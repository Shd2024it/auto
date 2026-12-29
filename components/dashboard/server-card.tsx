import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  Monitor,
  Wifi,
  WifiOff,
  FolderOpen,
} from "lucide-react";

import type { ServerResult } from "@/types/report";
import { formatNumber } from "@/lib/dashboard-formatters";

type AdvFile = {
  fileName: string;
  fileSize: number;
};

function formatSize(bytes: number = 0): string {
  if (!bytes) return "0 B";

  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );

  return `${(bytes / Math.pow(1024, index)).toFixed(2)} ${units[index]}`;
}

export function ServerCard({ server }: { server: ServerResult }) {
  const isOnline = server.status === "Available";

  // Group ADV files using filename prefix
  const advFiles: AdvFile[] = server.advFiles ?? [];

  const groupedAdvFiles = advFiles.reduce<Record<string, AdvFile[]>>(
    (groups, file) => {
      const fileName = file.fileName ?? "";
      const groupName = fileName.includes("-")
        ? fileName.split("-")[0]
        : "Other";

      if (!groups[groupName]) {
        groups[groupName] = [];
      }

      groups[groupName].push(file);

      return groups;
    },
    {},
  );

  const sortedGroups = Object.entries(groupedAdvFiles).sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true }),
  );

  return (
    <article
      className={`group relative min-w-0 overflow-hidden rounded-2xl border bg-white p-3 text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-black dark:text-white sm:p-4 ${
        isOnline
          ? "border-black/10 dark:border-white/10"
          : "border-red-300/50 dark:border-red-400/30"
      }`}
    >
      {/* Server Information */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
              isOnline
                ? "border-black/10 bg-black/[0.04] text-black dark:border-white/10 dark:bg-white/[0.08] dark:text-white"
                : "border-red-300/30 bg-red-50 text-red-600 dark:border-red-400/20 dark:bg-red-950/30 dark:text-red-400"
            }`}
          >
            <Monitor className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold">{server.server}</h3>

            <p className="text-[10px] text-black/50 dark:text-white/50">
              Computer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-500 rounded-full px-4 py-2">
          <div className="relative inline-flex size-3.5 items-center justify-center">
            <span
              className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isOnline ? "animate-ping bg-green-500" : "bg-red-400"
              }`}
            />

            <span
              className={`relative inline-flex size-2 rounded-full ${
                isOnline ? "bg-green-600" : "bg-red-500"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Server Status */}
      <div className="mt-2 flex items-center gap-1.5">
        {isOnline ? (
          <Wifi className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        ) : (
          <WifiOff className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
        )}

        <span
          className={`text-xs font-semibold ${
            isOnline
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {server.status}
        </span>
      </div>

      {/* File Statistics */}
      <div className="mt-2 border-t border-black/10 pt-3 dark:border-white/10">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-black/60 dark:text-white/60">
            <FileText className="size-4" />
            <span className="text-[14px]">Today's INI</span>
          </div>

          <span className="text-lg font-extrabold tabular-nums">
            {formatNumber(server.todayFiles ?? 0)}
          </span>
        </div>

        {/* <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-[11px] text-black/60 dark:text-white/60">
            Total INI files
          </span>

          <span className="text-xs font-bold tabular-nums">
            {formatNumber(server.totalIniFiles ?? 0)}
          </span>
        </div> */}
      </div>

      {/* ADV Files */}

      <div className="space-y-2">
        {sortedGroups.map(([groupName, files]) => (
          <div
            key={groupName}
            className="overflow-hidden rounded-lg border border-black/10 dark:border-white/10"
          >
            {/* Group Header */}
            <div className="flex items-center justify-between bg-black/[0.03] px-3 py-2 dark:bg-white/[0.05]">
              <div className="flex items-center gap-2">
                <FolderOpen className="h-3.5 w-3.5 text-blue-500" />

                <span className="text-xs font-bold">Group {groupName}</span>
              </div>

              <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                {files.length} files
              </span>
            </div>

            {/* Files */}
            <div className="divide-y divide-black/5 dark:divide-white/5">
              {files.map((file, index) => (
                <div
                  key={`${file.fileName}-${index}`}
                  className="flex items-center justify-between gap-2 px-3 py-2 transition-colors hover:bg-primary/5"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <FileText className="h-3.5 w-3.5 shrink-0 text-blue-500" />

                    <span className="break-all text-[11px] font-medium">
                      {file.fileName}
                    </span>
                  </div>

                  <span className="shrink-0 whitespace-nowrap rounded-md bg-black/[0.04] px-2 py-1 text-[10px] font-medium text-black/60 dark:bg-white/[0.08] dark:text-white/60">
                    {formatSize(file.fileSize)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Scan Status */}
      <div className="mt-3 flex items-center justify-center gap-2">
        <span
          className={`flex w-full items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
            server.scanComplete
              ? "rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400 dark:hover:bg-emerald-900/50"
              : "text-black/50 dark:text-white/50"
          }`}
        >
          {server.scanComplete ? (
            <CheckCircle2 className="h-3 w-3" />
          ) : (
            <Clock className="h-3 w-3" />
          )}

          {server.scanComplete ? "Scan complete" : "Scan pending"}
        </span>

        {server.scanErrors && server.scanErrors.length > 0 && (
          <span className="flex items-center gap-1 text-[10px] font-semibold text-red-600 dark:text-red-400">
            <AlertTriangle className="h-3 w-3" />
            {server.scanErrors.length} errors
          </span>
        )}
      </div>

      {/* Error Message */}
      {server.error && (
        <p className="mt-3 line-clamp-2 break-words rounded-lg border border-red-500/15 bg-red-50 p-2 text-[10px] text-red-700 dark:border-red-400/20 dark:bg-red-950/30 dark:text-red-300">
          {server.error}
        </p>
      )}
    </article>
  );
}
