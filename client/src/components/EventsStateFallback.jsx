import { AlertCircle, CalendarX2, RotateCcw } from "lucide-react";

/**
 * Shared error and empty fallback card for event listing sections.
 */
const EventsStateFallback = ({
  error = null,
  onRetry,
  dark = false,
  emptyTitle = "No events available right now",
  emptyDescription = "New events are added regularly. Check back soon or explore all categories.",
}) => {
  const isError = Boolean(error);

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`w-full rounded-2xl border p-8 sm:p-10 flex flex-col items-center justify-center text-center ${
        dark
          ? "bg-white/[0.04] border-white/10 text-white"
          : "bg-white border-neutral-200/80 text-neutral-900 shadow-2xs"
      }`}
    >
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3.5 border ${
          isError
            ? dark
              ? "bg-rose-500/15 border-rose-400/25 text-rose-300"
              : "bg-rose-50 border-rose-100 text-rose-500"
            : dark
              ? "bg-white/10 border-white/15 text-indigo-300"
              : "bg-neutral-100 border-neutral-200 text-neutral-500"
        }`}
      >
        {isError ? <AlertCircle size={22} /> : <CalendarX2 size={22} />}
      </div>

      <h3
        className={`text-base sm:text-lg font-bold ${
          dark ? "text-white" : "text-neutral-900"
        }`}
      >
        {isError ? "Unable to load events" : emptyTitle}
      </h3>

      <p
        className={`text-xs sm:text-sm mt-1 max-w-md ${
          dark ? "text-neutral-300" : "text-neutral-500"
        }`}
      >
        {isError
          ? "We could not reach the events service. Make sure the server is running and try again."
          : emptyDescription}
      </p>

      {isError && typeof onRetry === "function" && (
        <button
          type="button"
          onClick={onRetry}
          className={`mt-5 inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl cursor-pointer active:scale-[0.96] transition-[transform,background-color] duration-150 ease-out ${
            dark
              ? "bg-indigo-600 hover:bg-indigo-500 text-white"
              : "bg-[#6365f1] hover:bg-[#4f51e9] text-white shadow-xs"
          }`}
        >
          <RotateCcw size={15} />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};

export default EventsStateFallback;
