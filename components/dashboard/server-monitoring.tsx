"use client";

import { Loader2 } from "lucide-react";
import type { ServerResult, StatusFilter } from "@/types/report";
import { ServerCard } from "@/components/dashboard/server-card";
import { ServerCardSkeleton } from "@/components/dashboard/server-card-skeleton";
import { ServerEmptyState } from "@/components/dashboard/server-empty-state";
import { ServerFilters } from "@/components/dashboard/server-filters";

interface ServerMonitoringProps {
  servers: ServerResult[];
  totalServers: number;
  totalPCs: number;
  available: number;
  unavailable: number;
  loading: boolean;
  selectedDate: string;
  todayDate: string;
  search: string;
  statusFilter: StatusFilter;
  onDateChange: (value: string) => void;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StatusFilter) => void;
}

export function ServerMonitoring({
  servers,
  totalServers,
  totalPCs,
  available,
  unavailable,
  loading,
  selectedDate,
  todayDate,
  search,
  statusFilter,
  onDateChange,
  onSearchChange,
  onStatusChange,
}: ServerMonitoringProps) {
  return (
    <section className="space-y-5">
      <ServerFilters
        selectedDate={selectedDate}
        todayDate={todayDate}
        search={search}
        statusFilter={statusFilter}
        totalPCs={totalPCs}
        available={available}
        unavailable={unavailable}
        onDateChange={onDateChange}
        onSearchChange={onSearchChange}
        onStatusChange={onStatusChange}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium text-black/60 dark:text-white/60">
          Showing{" "}
          <span className="font-bold text-black dark:text-white">
            {servers.length}
          </span>{" "}
          of {totalServers} computers
        </p>

        {loading && (
          <span className="flex items-center gap-2.5 text-xl font-semibold text-black/70 dark:text-white/70">
            <Loader2 className="h-4 w-4 animate-spin" />
            Scanning servers...
          </span>
        )}
      </div>

      {loading && totalServers === 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <ServerCardSkeleton key={index} />
          ))}
        </div>
      ) : servers.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7">
          {servers.map((server) => (
            <ServerCard key={server.server} server={server} />
          ))}
        </div>
      ) : (
        <ServerEmptyState />
      )}
    </section>
  );
}
