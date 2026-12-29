"use client";

import { CalendarDays, Search } from "lucide-react";
import type { StatusFilter } from "@/types/report";

interface ServerFiltersProps {
  selectedDate: string;
  todayDate: string;
  search: string;
  statusFilter: StatusFilter;
  totalPCs: number;
  available: number;
  unavailable: number;
  onDateChange: (value: string) => void;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StatusFilter) => void;
}

export function ServerFilters({
  selectedDate,
  todayDate,
  search,
  statusFilter,
  totalPCs,
  available,
  unavailable,
  onDateChange,
  onSearchChange,
  onStatusChange,
}: ServerFiltersProps) {
  const filters = [
    { id: "all", label: "All", count: totalPCs },
    { id: "online", label: "Online", count: available },
    { id: "offline", label: "Offline", count: unavailable },
  ] as const;

  return (
    <>
      {/* Header and Date Picker */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-bold text-black dark:text-white sm:text-xl">
            Server Monitoring
          </h2>

          <p className="mt-1 text-xs text-black/60 dark:text-white/60 sm:text-sm">
            Monitor server availability and today's INI files.
          </p>
        </div>

        {/* Date Picker */}
        <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2 transition-colors dark:border-white/10 dark:bg-black">
          <CalendarDays className="h-4 w-4 shrink-0 text-black/60 dark:text-white/60" />

          <input
            type="date"
            value={selectedDate}
            max={todayDate}
            onChange={(event) => onDateChange(event.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-black outline-none dark:text-white"
          />
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search Input */}
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/50 dark:text-white/50" />

          <input
            type="text"
            placeholder="Search computer..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="h-11 w-full rounded-xl border border-black/15 bg-white pl-10 pr-4 text-sm text-black outline-none transition-all placeholder:text-black/40 focus:border-black focus:ring-2 focus:ring-black/10 dark:border-white/15 dark:bg-black dark:text-white dark:placeholder:text-white/40 dark:focus:border-white dark:focus:ring-white/10"
          />
        </div>

        {/* Status Filters */}
        <div className="grid grid-cols-3 gap-2">
          {filters.map((filter) => {
            const active = statusFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => onStatusChange(filter.id)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  active
                    ? "border-black bg-black text-white shadow-sm dark:border-white dark:bg-white dark:text-black"
                    : "border-black/10 bg-white text-black/60 hover:bg-black/[0.05] dark:border-white/10 dark:bg-black dark:text-white/60 dark:hover:bg-white/[0.08]"
                }`}
              >
                {filter.label}

                <span className="tabular-nums">{filter.count}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
