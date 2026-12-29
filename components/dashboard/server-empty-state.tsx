import { MonitorOff } from "lucide-react";

export function ServerEmptyState() {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-black/20 bg-white px-4 text-center shadow-sm transition-colors duration-300 dark:border-white/20 dark:bg-black">
      {/* Empty State Icon */}
      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-black/10 bg-black/[0.04] text-black dark:border-white/10 dark:bg-white/[0.08] dark:text-white">
        <MonitorOff className="h-9 w-9" />
      </div>

      {/* Heading */}
      <h3 className="font-bold text-black dark:text-white">
        No computers found
      </h3>

      {/* Description */}
      <p className="mt-1 text-xs text-black/60 dark:text-white/60">
        Try changing your search or status filter.
      </p>
    </div>
  );
}
