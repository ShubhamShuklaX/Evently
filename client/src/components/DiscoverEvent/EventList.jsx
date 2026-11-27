import {
  ArrowUpDown,
  LayoutGrid,
  List,
  AlertCircle,
  RotateCcw,
  Filter,
} from "lucide-react";
import EventCard from "./../EventCard";
import { EventCardSkeleton } from "../skeletons/EventSkeletons";
import { useState } from "react";
import { useBooking } from "../../context/BookingContext";
import Pagination from "../Pagination";

const ITEMS_PER_PAGE = 12;

const EventList = ({
  activeCategory,
  locationQuery,
  searchQuery,
  onOpenMobileFilter,
  activeFilterCount = 0,
}) => {
  const [layout, setLayout] = useState("grid");
  const [sortBy, setSortBy] = useState("relevance");
  const [currentPage, setCurrentPage] = useState(1);
  const { events, eventsLoading, eventsError, fetchEvents } = useBooking();

  const filteredEvents = events.filter((event) => {
    if (
      activeCategory &&
      event.category?.toLowerCase() !== activeCategory.toLowerCase()
    ) {
      return false;
    }

    if (
      locationQuery &&
      !event.location?.toLowerCase().includes(locationQuery.toLowerCase())
    ) {
      return false;
    }

    if (
      searchQuery &&
      !event.title?.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !event.description?.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // If it passes both tests, keep it!
    return true;
  });

  const sortedEvents = [...filteredEvents].sort((a, b) => {
    if (sortBy === "price-low") return (a.price || 0) - (b.price || 0);
    if (sortBy === "price-high") return (b.price || 0) - (a.price || 0);
    if (sortBy === "date") return new Date(a.date) - new Date(b.date);

    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  // Reset to page 1 whenever filters or sorting changes (React recommended render-phase adjustment)
  const filterKey = `${activeCategory}|${locationQuery}|${searchQuery}|${sortBy}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);

  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setCurrentPage(1);
  }

  // Pagination calculations: exactly 12 items per page
  const totalPages = Math.ceil(sortedEvents.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedEvents = sortedEvents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  return (
    <div className="flex-1 p-4 sm:p-6 md:p-8 min-w-0">
      {/* Header and Controls */}
      <div className="flex flex-col gap-6">
        {/* Title & View Switcher Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900">
              Discover Events
            </h1>
            <p className="text-neutral-600 text-sm sm:text-base mt-1">
              Showing{" "}
              <span className="text-neutral-900 font-semibold">
                {eventsLoading ? "..." : `${sortedEvents.length} events`}
              </span>
            </p>
          </div>

          {/* Controls: Mobile Filter Button + Sort + Layout Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Mobile Filter Button (placed below title on small screens, hidden on md: and above) */}
            <button
              type="button"
              onClick={onOpenMobileFilter}
              className="flex md:hidden items-center gap-1.5 h-8 px-2.5 rounded-lg border border-neutral-200/90 bg-white text-xs font-semibold text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 transition-colors shadow-2xs cursor-pointer active:scale-95 shrink-0"
            >
              <Filter size={13} className="text-[#6365f1]" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="bg-[#6365f1] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center h-8 border border-neutral-200/90 shadow-2xs rounded-lg px-2 bg-white hover:bg-neutral-50 transition-colors shrink-0">
              <ArrowUpDown
                size={13}
                className="text-neutral-400 mr-1.5 pointer-events-none shrink-0"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort events"
                className="text-xs font-medium text-neutral-700 bg-transparent outline-none cursor-pointer pr-0.5"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low</option>
                <option value="price-high">Price: High</option>
                <option value="date">Upcoming</option>
              </select>
            </div>

            {/* Layout Toggle */}
            <div className="flex items-center gap-0.5 border border-neutral-200/90 p-0.5 shadow-2xs rounded-lg bg-neutral-100/70 h-8 shrink-0">
              <button
                type="button"
                onClick={() => setLayout("grid")}
                aria-label="Grid view"
                className={`p-1.5 rounded-md cursor-pointer transition-all ${
                  layout === "grid"
                    ? "bg-white text-neutral-900 shadow-2xs"
                    : "text-neutral-500 hover:text-neutral-800 active:scale-95"
                }`}
              >
                <LayoutGrid size={13} />
              </button>

              <button
                type="button"
                onClick={() => setLayout("list")}
                aria-label="List view"
                className={`p-1.5 rounded-md cursor-pointer transition-all ${
                  layout === "list"
                    ? "bg-white text-neutral-900 shadow-2xs"
                    : "text-neutral-500 hover:text-neutral-800 active:scale-95"
                }`}
              >
                <List size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Events Grid/List Container */}
      <div
        role={eventsLoading ? "status" : undefined}
        aria-busy={eventsLoading || undefined}
        className={`mt-6 sm:mt-8 ${
          layout === "grid"
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6"
            : "flex flex-col gap-3 sm:gap-4"
        }`}
      >
        {eventsLoading ? (
          <>
            <span className="sr-only">Discovering upcoming events...</span>
            {Array.from({ length: layout === "grid" ? 8 : 5 }).map((_, idx) => (
              <EventCardSkeleton key={idx} layout={layout} />
            ))}
          </>
        ) : eventsError ? (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-center px-4">
            <div className="w-14 h-14 bg-rose-50 border border-rose-100 rounded-2xl flex items-center justify-center mb-4 text-rose-500 shadow-sm">
              <AlertCircle size={26} />
            </div>
            <h3 className="text-lg font-bold text-neutral-800">
              Unable to load events
            </h3>
            <p className="text-sm text-neutral-500 mt-1 max-w-sm mb-6">
              {eventsError}
            </p>
            <button
              type="button"
              onClick={fetchEvents}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#6365f1] hover:bg-[#4f51e9] text-white text-sm font-semibold rounded-xl transition-colors shadow-sm cursor-pointer active:scale-95"
            >
              <RotateCcw size={16} />
              Try Again
            </button>
          </div>
        ) : sortedEvents.length > 0 ? (
          paginatedEvents.map((event) => (
            <EventCard key={event.id} layout={layout} event={event} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-neutral-500">
            No events found matching your criteria.
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-3 mt-12 mb-8">
        {/* Count Indicator */}
        <p className="text-sm text-neutral-500 font-medium">
          Showing{" "}
          <span className="font-semibold text-neutral-900">
            {sortedEvents.length > 0 ? startIndex + 1 : 0} –{" "}
            {Math.min(startIndex + ITEMS_PER_PAGE, sortedEvents.length)}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-neutral-900">
            {sortedEvents.length}
          </span>{" "}
          events
        </p>

        {/* Numbered Pagination with sliding window */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 120, behavior: "smooth" });
            }}
          />
        )}
      </div>
    </div>
  );
};

export default EventList;
