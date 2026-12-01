import {
  Heart,
  ShoppingBag,
  Search,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
} from "lucide-react";
import { Link, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import logo from "../assets/Logo.webp";
import { useState } from "react";
import { useSearch } from "../context/SearchContext";

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { query, setQuery, isHeroSearchPast } = useSearch();

  const [searchParams] = useSearchParams();
  const urlSearch = searchParams.get("search") || "";
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);

  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 12,
  );
  const navigate = useNavigate();
  const token = localStorage.getItem("evently_token");
  const user = JSON.parse(localStorage.getItem("evently_user") || "null");
  const isOrganizer = user?.role === "organizer" || user?.role === "admin";

  useLenis(({ scroll }) => {
    const scrolled = scroll > 12;
    setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
  });

  // When on home page, only show search once the hero search bar has scrolled up to the header
  const showSearch = !isHome || isHeroSearchPast;
  // Blend seamlessly with the dark Expo Hero stage before scrolling past the hero search bar
  const isDarkHeroTop = isHome && !isHeroSearchPast;

  // Sync query when urlSearch changes externally (e.g. Reset All)
  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    setQuery(urlSearch);
  }

  const handleSignOut = () => {
    localStorage.removeItem("evently_token");
    localStorage.removeItem("evently_user");
    setIsMobileMenuOpen(false);
    void navigate("/");
  };

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    setIsMobileSearchOpen(false);
    setIsMobileMenuOpen(false);
    if (query.trim()) {
      void navigate(`/events?search=${encodeURIComponent(query.trim())}`);
    } else {
      void navigate("/events");
    }
  };

  const headerSurfaceClass = isDarkHeroTop
    ? isScrolled
      ? "bg-black/20 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
      : "bg-transparent border-b border-transparent"
    : "bg-white/55 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/60 shadow-[0_4px_24px_rgba(15,23,42,0.06)]";

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out ${headerSurfaceClass}`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-3 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img
            className={`w-7 h-7 sm:w-8 sm:h-8 object-contain transition-[filter] duration-300 ${
              isDarkHeroTop ? "brightness-125" : ""
            }`}
            src={logo}
            alt="Evently"
          />
          <span
            className={`font-bold text-xl sm:text-2xl tracking-tight transition-colors duration-300 ${
              isDarkHeroTop ? "text-white" : "text-[#1D1F23]"
            }`}
          >
            Evently
          </span>
        </Link>

        {/* Desktop / Tablet Search Container */}
        <div className="hidden md:flex flex-1 max-w-md lg:max-w-lg mx-2 lg:mx-4 items-center justify-center min-h-[40px]">
          <AnimatePresence mode="wait">
            {showSearch && (
              <motion.form
                key="header-search-form"
                initial={isHome ? { opacity: 0, scale: 0.88, y: -4 } : false}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: -4 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSearch}
                className="w-full flex items-center"
              >
                <div className="relative w-full">
                  <Search
                    strokeWidth={1.7}
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
                  />
                  <input
                    className="h-10 w-full pl-9 pr-3 bg-white/60 backdrop-blur-md text-sm text-[#1D1F23] placeholder:text-neutral-500 rounded-xl border border-neutral-200/70 outline-none transition-[background-color,border-color,box-shadow] duration-200 focus:border-[#6365f1] focus:bg-white/90 focus:ring-2 focus:ring-[#6365f1]/15"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    type="search"
                    placeholder="Search concerts, sports, theater..."
                  />
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Mobile search trigger */}
          <AnimatePresence>
            {showSearch && (
              <motion.button
                key="mobile-search-btn"
                initial={isHome ? { opacity: 0, scale: 0.75 } : false}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.2 }}
                type="button"
                title="Search"
                aria-label="Search"
                onClick={() => setIsMobileSearchOpen((prev) => !prev)}
                className="md:hidden p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-colors cursor-pointer active:scale-95"
              >
                <Search size={20} strokeWidth={1.8} />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Quick Icons (hidden on mobile when hamburger menu is present) */}
          <div className="hidden sm:flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              title="Saved Events"
              aria-label="Saved Events"
              onClick={() => navigate("/events")}
              className={`relative p-2 rounded-xl transition-[transform,background-color,color] duration-200 cursor-pointer active:scale-[0.96] ${
                isDarkHeroTop
                  ? "text-neutral-300 hover:text-white hover:bg-white/10"
                  : "text-neutral-600 hover:text-indigo-600 hover:bg-neutral-100"
              }`}
            >
              <Heart size={20} strokeWidth={1.8} />
              <span
                className={`absolute top-1.5 right-1.5 w-2 h-2 bg-pink-500 rounded-full ring-2 ${
                  isDarkHeroTop ? "ring-[#0D0F14]" : "ring-white"
                }`}
              />
            </button>
            <button
              type="button"
              title="My Bookings & Cart"
              aria-label="My Bookings & Cart"
              onClick={() => navigate("/bookings")}
              className={`relative p-2 rounded-xl transition-[transform,background-color,color] duration-200 cursor-pointer active:scale-[0.96] ${
                isDarkHeroTop
                  ? "text-neutral-300 hover:text-white hover:bg-white/10"
                  : "text-neutral-600 hover:text-indigo-600 hover:bg-neutral-100"
              }`}
            >
              <ShoppingBag size={20} strokeWidth={1.8} />
              <span
                className={`absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full ring-2 ${
                  isDarkHeroTop ? "ring-[#0D0F14]" : "ring-white"
                }`}
              />
            </button>
          </div>

          {/* Organizer portal shortcut */}
          {isOrganizer && (
            <Link
              to="/organizer"
              title="Organizer Hub"
              className={`w-9 h-9 sm:w-auto sm:px-3 flex items-center justify-center gap-1.5 rounded-xl border transition-[transform,background-color,color,border-color] duration-200 active:scale-[0.96] shrink-0 ${
                isDarkHeroTop
                  ? "bg-white/10 hover:bg-white/15 border-white/15 text-white"
                  : "bg-neutral-100 hover:bg-neutral-200 border-neutral-200/80 text-neutral-700"
              }`}
            >
              <LayoutDashboard
                className={`w-5 h-5 sm:w-4 sm:h-4 shrink-0 ${
                  isDarkHeroTop ? "text-indigo-400" : "text-indigo-600"
                }`}
              />
              <span className="hidden sm:inline text-[15px] font-semibold">
                Hub
              </span>
            </Link>
          )}

          <div
            className={`hidden sm:block w-px h-6 transition-colors duration-300 ${
              isDarkHeroTop ? "bg-white/15" : "bg-neutral-200"
            }`}
          />

          {/* Desktop Auth Controls */}
          {token ? (
            <div className="hidden sm:flex items-center gap-3">
              <button
                type="button"
                onClick={handleSignOut}
                className={`flex items-center justify-center gap-1.5 font-medium px-3.5 h-9 rounded-xl cursor-pointer border active:scale-[0.96] transition-[transform,background-color,color,border-color] duration-200 text-sm ${
                  isDarkHeroTop
                    ? "bg-white/10 border-white/15 text-neutral-100 hover:bg-rose-500/20 hover:text-rose-200 hover:border-rose-400/30"
                    : "bg-neutral-100 border-transparent text-neutral-600 hover:bg-rose-50 hover:text-rose-600"
                }`}
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="hidden sm:flex items-center justify-center bg-[#6365f1] text-white font-medium px-4 h-9 rounded-xl cursor-pointer hover:bg-[#4f51e9] active:scale-[0.96] transition-[transform,background-color] duration-150 text-sm shadow-xs"
            >
              Sign In
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className={`sm:hidden p-2 rounded-xl transition-colors cursor-pointer ${
              isDarkHeroTop
                ? "text-neutral-200 hover:text-white hover:bg-white/10"
                : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
            }`}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Search Bar */}
      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-neutral-100 bg-neutral-50/90 px-4 py-3"
          >
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1">
                <Search
                  strokeWidth={1.7}
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
                />
                <input
                  className="h-10 w-full pl-9 pr-3 bg-white text-sm text-[#1D1F23] placeholder:text-neutral-400 rounded-xl border border-neutral-200 outline-none focus:border-[#6365f1]"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="search"
                  placeholder="Search events..."
                />
              </div>
              <button
                type="submit"
                className="px-4 h-10 bg-[#6365f1] text-white text-sm font-semibold rounded-xl"
              >
                Go
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`sm:hidden overflow-hidden border-t px-4 py-4 flex flex-col gap-3 shadow-lg ${
              isDarkHeroTop
                ? "border-white/10 bg-[#161920]/95 text-neutral-200"
                : "border-neutral-100 bg-white text-neutral-700"
            }`}
          >
            <Link
              to="/events"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-3 py-2 text-sm font-semibold rounded-lg ${
                isDarkHeroTop ? "hover:bg-white/10 text-neutral-100" : "hover:bg-neutral-50 text-neutral-700"
              }`}
            >
              Discover Events
            </Link>
            <Link
              to="/bookings"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-3 py-2 text-sm font-semibold rounded-lg flex items-center justify-between ${
                isDarkHeroTop ? "hover:bg-white/10 text-neutral-100" : "hover:bg-neutral-50 text-neutral-700"
              }`}
            >
              <span>My Bookings</span>
              <span className="w-2 h-2 bg-indigo-500 rounded-full" />
            </Link>
            {isOrganizer && (
              <Link
                to="/organizer"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3 py-2 text-sm font-semibold rounded-lg flex items-center gap-2 ${
                  isDarkHeroTop
                    ? "text-indigo-400 hover:bg-white/10"
                    : "text-indigo-600 hover:bg-indigo-50"
                }`}
              >
                <LayoutDashboard size={16} /> Organizer Hub
              </Link>
            )}

            <div
              className={`pt-2 border-t ${
                isDarkHeroTop ? "border-white/10" : "border-neutral-100"
              }`}
            >
              {token ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className={`w-full flex items-center justify-center gap-2 font-semibold px-4 py-2.5 rounded-xl text-sm ${
                    isDarkHeroTop
                      ? "text-rose-300 bg-rose-500/15 border border-rose-400/20"
                      : "text-rose-600 bg-rose-50"
                  }`}
                >
                  <LogOut size={16} /> Sign Out
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    void navigate("/login");
                  }}
                  className="w-full flex items-center justify-center text-white bg-[#6365f1] font-semibold px-4 py-2.5 rounded-xl text-sm shadow-xs"
                >
                  Sign In / Register
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
