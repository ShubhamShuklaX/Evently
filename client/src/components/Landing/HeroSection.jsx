import { useCallback, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import { CalendarDays, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import "swiper/css";
import SearchBar from "./SearchBar";
import { useBooking } from "../../context/BookingContext";

const SWIPER_MODULES = [Autoplay, Keyboard, A11y];

const SWIPER_BREAKPOINTS = {
  0: { slidesPerView: 1.08, spaceBetween: 12 },
  640: { slidesPerView: 1.2, spaceBetween: 18 },
  1024: { slidesPerView: 1.32, spaceBetween: 24 },
  1440: { slidesPerView: 1.42, spaceBetween: 28 },
};

const SWIPER_KEYBOARD = { enabled: true };

const SWIPER_AUTOPLAY = {
  delay: 5500,
  disableOnInteraction: false,
  pauseOnMouseEnter: true,
};

const CURATED_FALLBACK_SLIDES = [
  {
    id: "featured-music",
    category: "Music",
    titlePrefix: "Feel Every",
    titleAccent: "Sold-Out Encore",
    description:
      "Front-row stadium tours, acoustic nights, and arena festivals with real-time interactive seat selection.",
    img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1400&q=80",
    ctaLabel: "Browse Music",
    ctaPath: "/events?category=Music",
    date: "This Season",
    location: "Arenas & Amphitheatres",
  },
  {
    id: "featured-sports",
    category: "Sports",
    titlePrefix: "Witness Championship",
    titleAccent: "Rivalry Live",
    description:
      "Lock in derby stands and courtside views in seconds—zero double-booking under flash-sale demand.",
    img: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1400&q=80",
    ctaLabel: "Browse Sports",
    ctaPath: "/events?category=Sports",
    date: "Matchdays",
    location: "National Stadiums",
  },
  {
    id: "featured-theater",
    category: "Theater",
    titlePrefix: "Step Inside Iconic",
    titleAccent: "Stagecraft",
    description:
      "Orchestral productions, West End dramas, and late-night comedy specials curated for unforgettable evenings.",
    img: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1400&q=80",
    ctaLabel: "Browse Theater",
    ctaPath: "/events?category=Theater",
    date: "Evening Shows",
    location: "Royal Opera & Halls",
  },
  {
    id: "featured-festival",
    category: "Festival",
    titlePrefix: "Experience Open-Air",
    titleAccent: "Soundscapes",
    description:
      "Multi-stage weekend festivals and cultural carnivals—reserve passes effortlessly and scan straight in.",
    img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80",
    ctaLabel: "Browse Festivals",
    ctaPath: "/events?category=Festival",
    date: "Weekend Lineup",
    location: "Festival Grounds",
  },
  {
    id: "featured-comedy",
    category: "Comedy",
    titlePrefix: "Unfiltered Live",
    titleAccent: "Stand-Up Specials",
    description:
      "Intimate comedy clubs and packed auditoriums with instant digital passes and verified seats.",
    img: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1400&q=80",
    ctaLabel: "Browse Comedy",
    ctaPath: "/events?category=Comedy",
    date: "This Weekend",
    location: "Top Auditoriums",
  },
];

const HeroSection = () => {
  const navigate = useNavigate();
  const { events } = useBooking();
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const { slides, hasLiveSlides } = useMemo(() => {
    const primarySlide = {
      id: "hero-primary",
      isPrimary: true,
      badge: "Live Events are Back",
      titlePrefix: "Discover Unforgettable",
      titleAccent: "Live Experience",
      description:
        "From world-class concerts to heart-pounding sports matches, find your next adventure on Evently. Secure your seats in seconds with our premium booking experience.",
      img: "/heroSection1.webp",
      ctaLabel: "Explore Events",
      ctaPath: "/events",
    };

    const liveEventSlides = (events || [])
      .filter((e) => e?.id && e?.title && e?.img)
      .slice(0, 5)
      .map((event) => ({
        id: event.id,
        isPrimary: false,
        badge: event.category || "Featured",
        titlePrefix: event.title,
        titleAccent: null,
        description:
          event.description ||
          "Reserve exact seats on the interactive venue map with instant booking confirmation.",
        img: event.img,
        ctaLabel: `Book Seats · ₹${event.price ?? 0}`,
        ctaPath: `/events/${event.id}`,
        date: event.date
          ? `${event.date}${event.time ? ` · ${event.time}` : ""}`
          : null,
        location: event.location || null,
      }));

    // Maintain 6 total slides so Swiper loop buffer has plenty of room around fractional centeredSlides
    const secondarySlides = [...liveEventSlides];
    for (const fallback of CURATED_FALLBACK_SLIDES) {
      if (secondarySlides.length >= 5) break;
      if (!secondarySlides.some((s) => s.id === fallback.id)) {
        secondarySlides.push({
          ...fallback,
          isPrimary: false,
          badge: fallback.category,
        });
      }
    }

    return {
      slides: [primarySlide, ...secondarySlides],
      hasLiveSlides: liveEventSlides.length > 0,
    };
  }, [events]);

  const applyExpoTransforms = useCallback((swiper) => {
    if (!swiper?.slides) return;

    for (let i = 0; i < swiper.slides.length; i += 1) {
      const slideEl = swiper.slides[i];
      const rawProgress = slideEl.progress ?? 0;
      const clamped = Math.max(-1.5, Math.min(1.5, rawProgress));
      const absProgress = Math.min(1, Math.abs(clamped));

      const cardEl = slideEl.querySelector(".hero-expo-card");
      const imageEl = slideEl.querySelector(".hero-expo-image");
      const contentEl = slideEl.querySelector(".hero-expo-content");

      if (cardEl) {
        const scale = 1 - absProgress * 0.08;
        const opacity = 1 - absProgress * 0.45;
        cardEl.style.transform = `scale(${scale.toFixed(4)})`;
        cardEl.style.opacity = opacity.toFixed(3);
      }

      if (imageEl) {
        const shiftX = clamped * -10;
        const imgScale = 1 + absProgress * 0.08;
        imageEl.style.transform = `translate3d(${shiftX.toFixed(2)}%, 0, 0) scale(${imgScale.toFixed(4)})`;
      }

      if (contentEl) {
        const textShiftX = clamped * 28;
        const textOpacity = Math.max(0, 1 - absProgress * 1.35);
        contentEl.style.transform = `translate3d(${textShiftX.toFixed(1)}px, 0, 0)`;
        contentEl.style.opacity = textOpacity.toFixed(3);
        contentEl.style.pointerEvents = absProgress < 0.3 ? "auto" : "none";
      }
    }
  }, []);

  const applyExpoTransition = useCallback((swiper, duration) => {
    if (!swiper?.slides) return;

    for (let i = 0; i < swiper.slides.length; i += 1) {
      const slideEl = swiper.slides[i];
      const targets = slideEl.querySelectorAll(
        ".hero-expo-card, .hero-expo-image, .hero-expo-content",
      );
      targets.forEach((el) => {
        el.style.transitionDuration = `${duration}ms`;
      });
    }
  }, []);

  const handleSlideChange = useCallback((swiper) => {
    setActiveIndex(swiper.realIndex);
  }, []);

  return (
    <div className="relative mb-10 sm:mb-12">
      <div className="relative w-full bg-[#0D0F14] pt-18 sm:pt-20 lg:pt-21 pb-11 sm:pb-13 overflow-hidden">
        {/* Adaptive ambient backdrop extending under the fixed transparent header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {slides.map((slide, idx) => (
            <img
              key={`backdrop-${slide.id}`}
              src={slide.img}
              alt=""
              loading={idx === 0 ? "eager" : "lazy"}
              decoding="async"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/heroSection1.webp";
              }}
              className={`absolute inset-0 w-full h-full object-cover scale-125 blur-[72px] saturate-150 transition-opacity duration-700 ease-out ${
                idx === activeIndex ? "opacity-85" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-linear-to-b from-black/25 via-black/15 to-[#0D0F14]/75" />
        </div>

        <div className="relative z-10 w-full">
          <Swiper
            key={hasLiveSlides ? "live-expo" : "fallback-expo"}
            modules={SWIPER_MODULES}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              applyExpoTransforms(swiper);
            }}
            onAfterInit={applyExpoTransforms}
            onProgress={applyExpoTransforms}
            onSetTransition={applyExpoTransition}
            onSlideChange={handleSlideChange}
            watchSlidesProgress={true}
            centeredSlides={true}
            loop={true}
            speed={700}
            grabCursor={true}
            keyboard={SWIPER_KEYBOARD}
            autoplay={prefersReducedMotion ? false : SWIPER_AUTOPLAY}
            breakpoints={SWIPER_BREAKPOINTS}
            className="hero-expo-swiper w-full"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.id}>
                <div className="hero-expo-card relative w-full h-[370px] sm:h-[410px] lg:h-[435px] xl:h-[465px] 2xl:h-[510px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#1D1F23] shadow-2xl shadow-black/60 ring-1 ring-white/15 flex items-center">
                  <img
                    src={slide.img}
                    alt={
                      slide.titleAccent
                        ? `${slide.titlePrefix} ${slide.titleAccent}`
                        : slide.titlePrefix
                    }
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/heroSection1.webp";
                    }}
                    className="hero-expo-image absolute inset-y-0 -left-[14%] w-[128%] max-w-none h-full object-cover object-[center_65%]"
                  />

                  <div className="absolute inset-0 bg-linear-to-r from-[#111318]/95 via-black/65 to-black/20" />

                  <div className="hero-expo-content relative z-10 w-full px-5 sm:px-10 lg:px-14 py-8 sm:py-10 flex flex-col justify-center">
                    <div className="text-white flex flex-col gap-3 sm:gap-4 max-w-2xl">
                      <span className="px-3 bg-indigo-800/85 border border-indigo-400/25 rounded-full w-fit h-7 sm:h-8 inline-flex items-center justify-center text-xs sm:text-sm font-medium text-indigo-100">
                        {slide.badge}
                      </span>

                      {slide.isPrimary ? (
                        <h1 className="text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-extrabold text-[#F6F7F9FF] leading-[1.12] tracking-tight flex flex-col">
                          {slide.titlePrefix}{" "}
                          <span className="text-indigo-400 italic font-serif">
                            {slide.titleAccent}
                          </span>
                        </h1>
                      ) : (
                        <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold text-[#F6F7F9FF] leading-[1.15] tracking-tight line-clamp-2">
                          {slide.titlePrefix}{" "}
                          {slide.titleAccent && (
                            <span className="text-indigo-400 italic font-serif block sm:inline">
                              {slide.titleAccent}
                            </span>
                          )}
                        </h2>
                      )}

                      <p className="max-w-xl leading-relaxed text-xs sm:text-base text-[#DFE1E4FF] line-clamp-2 sm:line-clamp-3">
                        {slide.description}
                      </p>

                      {!slide.isPrimary && (slide.date || slide.location) && (
                        <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs sm:text-sm text-indigo-100/90 font-medium">
                          {slide.date && (
                            <span className="inline-flex items-center gap-1.5">
                              <CalendarDays
                                size={15}
                                className="text-indigo-400 shrink-0"
                              />
                              <span>{slide.date}</span>
                            </span>
                          )}
                          {slide.location && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin
                                size={15}
                                className="text-indigo-400 shrink-0"
                              />
                              <span className="truncate max-w-[240px] sm:max-w-xs">
                                {slide.location}
                              </span>
                            </span>
                          )}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                        <button
                          type="button"
                          onClick={() => void navigate(slide.ctaPath)}
                          className="bg-indigo-600 text-[#F4F6FF] font-medium px-5 sm:px-6 h-10 sm:h-11 rounded-full cursor-pointer hover:bg-indigo-700 active:scale-[0.96] transition-[transform,background-color] duration-150 ease-out text-xs sm:text-base"
                        >
                          {slide.ctaLabel}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            document
                              .getElementById("categories")
                              ?.scrollIntoView({ behavior: "smooth" })
                          }
                          className="bg-transparent border border-white/50 text-[#F4F6FF] font-medium px-5 sm:px-6 h-10 sm:h-11 rounded-full cursor-pointer hover:bg-white/10 active:scale-[0.96] transition-[transform,background-color] duration-150 ease-out text-xs sm:text-base"
                        >
                          Learn More
                        </button>
                      </div>

                      {slide.isPrimary && (
                        <>
                          <div className="w-full max-w-lg h-px bg-neutral-700/80 my-0.5 hidden sm:block" />
                          <div className="w-full max-w-lg hidden sm:grid grid-cols-3 gap-4">
                            <div>
                              <span className="text-xl sm:text-2xl font-mono font-bold text-[#F4F6FF] tabular-nums">
                                50k+
                              </span>
                              <p className="text-xs sm:text-sm font-medium text-[#C8CBCFFF]">
                                Active Users
                              </p>
                            </div>
                            <div>
                              <span className="text-xl sm:text-2xl font-mono font-bold text-[#F4F6FF] tabular-nums">
                                1.2k+
                              </span>
                              <p className="text-xs sm:text-sm font-medium text-[#C8CBCFFF]">
                                Global Venues
                              </p>
                            </div>
                            <div>
                              <span className="text-xl sm:text-2xl font-mono font-bold text-[#F4F6FF] tabular-nums">
                                24/7
                              </span>
                              <p className="text-xs sm:text-sm font-medium text-[#C8CBCFFF]">
                                Customer Support
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Desktop/Tablet Prev & Next Navigation Arrows */}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => swiperRef.current?.slidePrev()}
            className="hidden sm:flex items-center justify-center absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-indigo-600 hover:border-indigo-500 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 transition-[transform,background-color,border-color] duration-150 ease-out cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            aria-label="Next slide"
            onClick={() => swiperRef.current?.slideNext()}
            className="hidden sm:flex items-center justify-center absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-indigo-600 hover:border-indigo-500 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 transition-[transform,background-color,border-color] duration-150 ease-out cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Interactive Pill Pagination */}
        <div
          className="relative z-20 flex items-center justify-center gap-2 mt-3 sm:mt-3.5"
          role="tablist"
          aria-label="Hero showcase slides"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1}: ${slide.titlePrefix}`}
                onClick={() => swiperRef.current?.slideToLoop(idx)}
                className={`h-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 transition-[width,background-color] duration-200 ease-out cursor-pointer ${
                  isActive
                    ? "w-7 bg-indigo-500"
                    : "w-2 bg-white/30 hover:bg-white/55"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Floating SearchBar (Preserved for Lenis header-dock animation) */}
      <div
        id="hero-search-container"
        className="-mt-8 sm:-mt-10 relative z-20 max-w-5xl mx-auto px-4 sm:px-6"
      >
        <SearchBar />
      </div>
    </div>
  );
};

export default HeroSection;
