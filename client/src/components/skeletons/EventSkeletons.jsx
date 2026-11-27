import Header from "../Header";
import Footer from "../Footer";

/**
 * Single placeholder bone with GPU-composited shimmer (respects prefers-reduced-motion).
 */
const Bone = ({ className = "", dark = false }) => (
  <div
    aria-hidden="true"
    className={`${
      dark ? "skeleton-bone-dark bg-white/10" : "skeleton-bone bg-neutral-200/75"
    } ${className}`}
  />
);

/**
 * Skeleton mirror of EventCard (supports both "grid" and "list" layouts).
 */
export const EventCardSkeleton = ({ layout = "grid" }) => {
  if (layout === "list") {
    return (
      <div
        aria-hidden="true"
        className="bg-white border border-neutral-200/80 rounded-2xl shadow-xs flex flex-row overflow-hidden sm:h-48"
      >
        {/* Left image placeholder */}
        <div className="relative shrink-0 w-28 xs:w-36 sm:w-64 md:w-72 bg-neutral-100 overflow-hidden">
          <Bone className="w-full h-full rounded-none" />
          <Bone className="absolute top-2 left-2 sm:top-3.5 sm:left-3.5 h-5 w-16 rounded-full bg-neutral-300/80" />
        </div>

        {/* Center info placeholder */}
        <div className="flex-1 p-3 sm:py-4 sm:px-6 flex flex-col justify-between min-w-0">
          <div>
            <Bone className="h-3.5 w-36 rounded-md" />
            <Bone className="h-5 sm:h-6 w-3/4 rounded-md mt-2" />
            <div className="hidden sm:flex flex-col gap-1.5 mt-3">
              <Bone className="h-3.5 w-full rounded-md" />
              <Bone className="h-3.5 w-4/5 rounded-md" />
            </div>
          </div>

          <Bone className="h-3.5 w-44 rounded-md mt-2 sm:mt-0" />

          {/* Mobile inline footer */}
          <div className="flex sm:hidden items-center justify-between pt-2 mt-1.5 border-t border-neutral-100">
            <Bone className="h-4 w-16 rounded-md" />
            <Bone className="h-7 w-16 rounded-lg" />
          </div>
        </div>

        {/* Right price & CTA placeholder (Tablet & Desktop) */}
        <div className="hidden sm:flex sm:flex-col items-end justify-center p-5 sm:py-5 sm:px-6 sm:border-l border-neutral-100 shrink-0 gap-3">
          <div className="flex flex-col items-end gap-1.5">
            <Bone className="h-2.5 w-20 rounded-sm" />
            <Bone className="h-7 w-20 rounded-md" />
          </div>
          <Bone className="h-10 w-32 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="bg-white border border-neutral-200/80 rounded-2xl shadow-xs flex flex-col overflow-hidden"
    >
      {/* Top media placeholder */}
      <div className="relative w-full h-52 bg-neutral-100 overflow-hidden shrink-0">
        <Bone className="w-full h-full rounded-none" />
        <Bone className="absolute top-3.5 left-3.5 h-6 w-20 rounded-full bg-neutral-300/80" />
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <Bone className="h-3.5 w-32 rounded-md" />
          <Bone className="h-5 w-4/5 rounded-md mt-2.5" />
          <Bone className="h-3.5 w-3/5 rounded-md mt-2.5" />
        </div>

        <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <Bone className="h-2.5 w-10 rounded-sm" />
            <Bone className="h-5 w-16 rounded-md" />
          </div>
          <Bone className="h-8 w-20 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton mirror of MarkYourCalendars horizontal event card.
 */
export const CalendarEventSkeleton = () => (
  <div
    aria-hidden="true"
    className="flex flex-col sm:flex-row bg-white rounded-2xl border border-neutral-200 overflow-hidden sm:h-72 lg:h-75"
  >
    <Bone className="w-full sm:w-56 md:w-64 lg:w-70 h-48 sm:h-full shrink-0 rounded-none" />
    <div className="flex flex-col justify-between p-5 sm:p-6 flex-1 min-w-0">
      <div>
        <Bone className="h-6 w-20 rounded-full" />
        <Bone className="h-5 sm:h-6 w-4/5 rounded-md mt-3" />
        <Bone className="h-4 w-44 rounded-md mt-3" />
        <Bone className="h-4 w-36 rounded-md mt-2" />
      </div>
      <div className="pt-3.5 mt-3.5 border-t border-neutral-200 flex items-center justify-between">
        <Bone className="h-6 w-16 rounded-md" />
        <Bone className="h-5 w-5 rounded-full" />
      </div>
    </div>
  </div>
);

/**
 * Skeleton mirror of WhatsTrending dark full-bleed event card.
 */
export const TrendingEventSkeleton = () => (
  <div
    aria-hidden="true"
    className="relative rounded-2xl overflow-hidden h-80 sm:h-96 md:h-100 bg-neutral-800/75 border border-white/10"
  >
    <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6">
      <Bone dark className="h-6 w-24 rounded-full mb-3" />
      <Bone dark className="h-6 sm:h-7 w-3/4 rounded-md" />
      <div className="flex flex-wrap items-center gap-4 mt-3 mb-5">
        <Bone dark className="h-4 w-36 rounded-md" />
        <Bone dark className="h-4 w-28 rounded-md" />
      </div>
      <Bone dark className="h-10 sm:h-11 w-full rounded-full" />
    </div>
  </div>
);

/**
 * Skeleton mirror of Success/RecommendedEvents card.
 */
export const RecommendedCardSkeleton = () => (
  <div aria-hidden="true" className="block">
    <Bone className="w-full h-64 rounded-2xl mb-4" />
    <Bone className="h-5 w-3/4 rounded-md mb-2" />
    <Bone className="h-4 w-24 rounded-md" />
  </div>
);

/**
 * Full-page layout-matched skeleton for EventDetails.
 */
export const EventDetailsSkeleton = () => (
  <div className="min-h-screen flex flex-col bg-[#F6F7F9]" role="status" aria-busy="true">
    <span className="sr-only">Loading event details...</span>
    <Header />

    {/* Hero skeleton matching EventHero height */}
    <div className="relative min-h-[420px] sm:min-h-[480px] lg:h-130 w-full bg-[#1D1F23] overflow-hidden flex flex-col justify-end">
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 pt-16">
        <div className="flex items-center gap-3">
          <Bone dark className="h-6 w-24 rounded-full" />
          <Bone dark className="h-5 w-32 rounded-md" />
        </div>
        <Bone dark className="h-9 sm:h-12 w-4/5 max-w-2xl rounded-lg mt-4" />
        <Bone dark className="h-4 sm:h-5 w-full max-w-xl rounded-md mt-3" />
        <Bone dark className="h-4 sm:h-5 w-2/3 max-w-md rounded-md mt-2" />
        <div className="flex flex-wrap gap-6 mt-6">
          <Bone dark className="h-4 w-32 rounded-md" />
          <Bone dark className="h-4 w-40 rounded-md" />
        </div>
      </div>
    </div>

    {/* Main 2-column content skeleton */}
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_380px] gap-8 items-start">
      <div className="flex flex-col gap-8 sm:gap-10 min-w-0">
        {/* EventInfoBar skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 bg-white border border-neutral-200 rounded-2xl p-4 sm:p-6">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="flex items-start gap-3">
              <Bone className="w-11 h-11 rounded-full shrink-0" />
              <div className="flex-1 min-w-0">
                <Bone className="h-3 w-14 rounded-sm" />
                <Bone className="h-4 w-28 rounded-md mt-2" />
              </div>
            </div>
          ))}
        </div>

        {/* AboutEvent skeleton */}
        <div>
          <Bone className="h-7 sm:h-8 w-52 rounded-md" />
          <div className="mt-5 flex flex-col gap-2.5">
            <Bone className="h-4 w-full rounded-md" />
            <Bone className="h-4 w-11/12 rounded-md" />
            <Bone className="h-4 w-4/5 rounded-md" />
          </div>
          <Bone className="h-6 w-36 rounded-md mt-10" />
          <div className="flex flex-wrap gap-3 mt-4">
            {[0, 1, 2, 3].map((idx) => (
              <Bone key={idx} className="h-10 w-36 rounded-lg" />
            ))}
          </div>
        </div>

        {/* OrganizerCard skeleton */}
        <div className="flex items-center bg-white border border-neutral-200 rounded-2xl p-4 sm:p-6 shadow-xs gap-4">
          <Bone className="w-12 h-12 sm:w-14 sm:h-14 rounded-full shrink-0" />
          <div className="flex-1 min-w-0">
            <Bone className="h-5 w-44 rounded-md" />
            <Bone className="h-3.5 w-56 rounded-md mt-2" />
          </div>
        </div>
      </div>

      {/* Right sticky BookingCard skeleton */}
      <div className="bg-white border border-neutral-200 rounded-2xl shadow-lg shadow-black/5 p-5 sm:p-6">
        <Bone className="h-3.5 w-28 rounded-sm" />
        <Bone className="h-9 w-36 rounded-md mt-3" />
        <div className="h-px bg-neutral-200 my-5" />
        <Bone className="h-13 w-full rounded-xl mt-5" />
        <Bone className="h-3 w-44 rounded-sm mx-auto mt-4" />
      </div>
    </div>

    <Footer />
  </div>
);

/**
 * Full-page layout-matched skeleton for SeatSelection when event metadata loads.
 */
export const SeatSelectionSkeleton = () => (
  <div className="min-h-screen flex flex-col bg-[#F6F7F9]" role="status" aria-busy="true">
    <span className="sr-only">Loading seat selection...</span>
    <Header />
    <div className="bg-white border-b border-neutral-200 py-3 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <Bone className="h-5 w-40 rounded-md" />
        <Bone className="h-6 w-28 rounded-full" />
      </div>
    </div>
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_380px] gap-8 items-start">
        <div className="flex flex-col gap-6 sm:gap-8 min-w-0">
          <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 flex items-center gap-4">
            <Bone className="w-16 h-16 rounded-xl shrink-0" />
            <div className="flex-1 min-w-0">
              <Bone className="h-5 w-56 rounded-md" />
              <Bone className="h-4 w-40 rounded-md mt-2" />
            </div>
          </div>
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center gap-5">
            <Bone className="h-7 w-64 rounded-full" />
            <div className="w-full max-w-md flex flex-col gap-3 mt-4">
              {[0, 1, 2, 3, 4].map((row) => (
                <Bone key={row} className="h-8 w-full rounded-lg" />
              ))}
            </div>
          </div>
        </div>
        <div className="bg-white border border-neutral-200 rounded-2xl p-6 flex flex-col gap-4">
          <Bone className="h-6 w-40 rounded-md" />
          <Bone className="h-4 w-full rounded-md" />
          <Bone className="h-4 w-3/4 rounded-md" />
          <div className="h-px bg-neutral-200 my-2" />
          <Bone className="h-12 w-full rounded-xl" />
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

/**
 * Skeleton mirror of Organizer MetricsCards (4-column KPI strip).
 */
export const MetricsCardsSkeleton = () => (
  <div
    role="status"
    aria-busy="true"
    className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5 mb-6 sm:mb-8 lg:mb-10"
  >
    <span className="sr-only">Loading performance metrics...</span>
    {[0, 1, 2, 3].map((idx) => (
      <div
        key={idx}
        aria-hidden="true"
        className="bg-white border border-neutral-200/80 rounded-xl p-3.5 sm:p-4.5 lg:p-5 shadow-xs flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <Bone className="h-3 w-24 rounded-sm" />
          <Bone className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg shrink-0" />
        </div>
        <div className="mt-3 mb-1 flex items-center gap-2">
          <Bone className="h-7 sm:h-8 w-20 rounded-md" />
          <Bone className="h-5 w-14 rounded-full" />
        </div>
        <div className="mt-3 pt-3 border-t border-neutral-100 flex items-center justify-between">
          <Bone className="h-3 w-32 rounded-sm" />
          <Bone className="hidden sm:block h-3 w-12 rounded-sm" />
        </div>
      </div>
    ))}
  </div>
);

/**
 * Skeleton mirror of Organizer EventsTable rows.
 */
export const EventsTableSkeleton = ({ rows = 5 }) => (
  <div
    role="status"
    aria-busy="true"
    className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm"
  >
    <span className="sr-only">Loading your events...</span>
    <div className="overflow-x-auto" aria-hidden="true">
      <div className="min-w-[760px]">
        <div className="grid grid-cols-[minmax(0,2.5fr)_minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)_110px] items-center gap-4 px-6 py-3.5 bg-neutral-50 border-b border-neutral-200 text-xs font-semibold uppercase tracking-wider text-neutral-500">
          <span>Event & Category</span>
          <span>Date & Time</span>
          <span>Tickets / Capacity</span>
          <span>Pricing</span>
          <span>Revenue</span>
          <span>Status</span>
          <span className="text-center">Actions</span>
        </div>

        <div className="divide-y divide-neutral-100">
          {Array.from({ length: rows }).map((_, idx) => (
            <div
              key={idx}
              className="grid grid-cols-[minmax(0,2.5fr)_minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)_110px] gap-4 px-6 py-5 items-center"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Bone className="w-12 h-12 rounded-xl shrink-0" />
                <div className="flex-1 min-w-0">
                  <Bone className="h-4 w-40 rounded-md" />
                  <Bone className="h-3 w-20 rounded-sm mt-2" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <Bone className="h-3.5 w-24 rounded-sm" />
                <Bone className="h-3 w-16 rounded-sm" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Bone className="h-3.5 w-20 rounded-sm" />
                <Bone className="h-2 w-full max-w-28 rounded-full" />
              </div>
              <Bone className="h-4 w-16 rounded-sm" />
              <Bone className="h-4 w-20 rounded-sm" />
              <Bone className="h-6 w-14 rounded-full" />
              <div className="flex items-center justify-center gap-2">
                <Bone className="w-7 h-7 rounded-lg" />
                <Bone className="w-7 h-7 rounded-lg" />
                <Bone className="w-7 h-7 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/**
 * Full-page layout-matched skeleton for EditEvent form view.
 */
export const EditEventSkeleton = () => (
  <div className="min-h-screen bg-[#F6F7F9] font-sans flex flex-col" role="status" aria-busy="true">
    <span className="sr-only">Loading event details...</span>
    <Header />
    <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10" aria-hidden="true">
      <div className="mb-6 sm:mb-8">
        <Bone className="h-4 w-32 rounded-sm mb-4" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <Bone className="h-8 w-36 rounded-md" />
              <Bone className="h-6 w-24 rounded-md" />
              <Bone className="h-6 w-14 rounded-full" />
            </div>
            <Bone className="h-4 w-72 rounded-sm mt-2" />
          </div>
          <Bone className="h-10 w-36 rounded-xl" />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {[0, 1, 2].map((section) => (
          <div
            key={section}
            className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col gap-5"
          >
            <Bone className="h-6 w-44 rounded-md" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Bone className="h-11 w-full rounded-xl" />
              <Bone className="h-11 w-full rounded-xl" />
            </div>
            <Bone className="h-24 w-full rounded-xl" />
          </div>
        ))}
      </div>
    </main>
    <Footer />
  </div>
);
