"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Monitor,
  RefreshCw,
  Wifi,
  WifiOff,
  FileText,
  Clock1,
  Computer,
  Calculator,
  AlertCircle,
  Activity,
  Server,
  CheckCircle2,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PCDetailsDialog } from "@/components/components/PCDetailsDialog";

interface PC {
  name: string;
  status: "Online" | "Offline";
  advCount: number;
}

interface PCData {
  success: boolean;
  checkedAt: string;
  summary: {
    totalPCs: number;
    online: number;
    offline: number;
    totalAdvFiles: number;
  };
  pcs: PC[];
}

const REFRESH_INTERVAL = 30;

export default function Home() {
  const [data, setData] = useState<PCData | null>(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL);

  const [selectedPC, setSelectedPC] = useState<any>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const fetchPCs = useCallback(async () => {
    try {
      setRefreshing(true);

      const response = await fetch("/api/pcs", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const result: PCData = await response.json();

      if (!result.success) {
        throw new Error("Unable to load PC data");
      }

      setData(result);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
      setRefreshing(false);
      setCountdown(REFRESH_INTERVAL);
    }
  }, []);

  useEffect(() => {
    fetchPCs();

    const interval = setInterval(fetchPCs, REFRESH_INTERVAL * 1000);

    return () => clearInterval(interval);
  }, [fetchPCs]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? REFRESH_INTERVAL : prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handlePCClick = (pc: any) => {
    setSelectedPC(pc);
    setDetailsOpen(true);
  };

  useEffect(() => {
    console.log("PC DATA:", data?.pcs);
    console.log("FIRST PC:", data?.pcs?.[0]);
  }, [data]);

  const online = data?.summary.online ?? 0;
  const offline = data?.summary.offline ?? 0;
  const totalFiles = data?.summary.totalAdvFiles ?? 0;
  const totalPCs = data?.summary.totalPCs ?? 39;

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-background dark:bg-blend-darken">
      <div className="mx-auto w-full max-w-[1800px] space-y-6 p-3 sm:p-5 lg:p-7">
        {/* ================= HEADER ================= */}

        <header className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-5 text-black shadow-lg shadow-black/10 transition-colors duration-300 dark:border-white/10 dark:bg-black dark:text-white dark:shadow-white/5">
          {/* Background Effects */}
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-black/[0.03] blur-3xl dark:bg-white/[0.05]" />

          <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-black/[0.03] blur-3xl dark:bg-white/[0.05]" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-center gap-4">
              {/* Icon */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-black/[0.04] text-black shadow-sm dark:border-white/15 dark:bg-white/[0.08] dark:text-white">
                <Computer size={28} />
              </div>

              {/* Heading */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-5">
                  <h1 className="inline-block cursor-pointer bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 to-blue-500 bg-[length:200%_auto] bg-clip-text text-xl font-extrabold tracking-tight text-transparent animate-gradient transition-transform duration-300 hover:scale-105 sm:text-xl">
                    Auto Dashboard
                  </h1>

                  <Badge className="border-0 bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-950/50 dark:text-green-400 ml-5 h-8 w-32">
                    <Activity size={12} className="mr-1 text-green-900" />
                    Live Monitor
                  </Badge>
                </div>

                <p className="mt-1 text-sm text-black/60 dark:text-white/60">
                  Monitor your computers and ADV file statistics
                </p>
              </div>
            </div>

            {/* Refresh Button */}
            <Button
              onClick={fetchPCs}
              disabled={refreshing}
              className="group h-11 w-full gap-2 rounded-xl border border-black bg-black px-6 font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-black/80 hover:shadow-lg disabled:opacity-60 dark:border-white dark:bg-white dark:text-black dark:hover:bg-white/85 sm:w-auto"
            >
              <RefreshCw
                size={17}
                className={
                  refreshing
                    ? "animate-spin"
                    : "transition-transform duration-500 group-hover:rotate-180"
                }
              />
              {refreshing ? "Refreshing..." : "Refresh Data"}
            </Button>
          </div>

          {/* Header Bottom Info */}
          <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-black/10 pt-4 text-xs font-medium text-black/60 dark:border-white/15 dark:text-white/60">
            <span className="flex items-center gap-2">
              <Server size={14} />
              Network Monitoring
            </span>

            <span className="flex items-center gap-2">
              <RefreshCw size={14} />
              Automatic refresh every 30 seconds
            </span>

            <span className="flex items-center gap-2">
              <Activity size={14} />
              {data ? "System connected" : "Connecting to system"}
            </span>
          </div>
        </header>

        {/* ================= ERROR ================= */}

        {error && (
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4 text-black shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-black dark:text-white sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-center gap-3">
              {/* Error Icon */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
                <AlertCircle size={20} />
              </div>

              {/* Error Message */}
              <div className="min-w-0">
                <p className="font-bold text-black dark:text-white">
                  Connection Error
                </p>

                <p className="break-words text-sm text-black/60 dark:text-white/60">
                  {error}
                </p>
              </div>
            </div>

            {/* Retry Button */}
            <Button
              size="sm"
              variant="outline"
              onClick={fetchPCs}
              disabled={refreshing}
              className="rounded-xl border-black/15 bg-white text-black hover:bg-black hover:text-white disabled:opacity-50 dark:border-white/20 dark:bg-black dark:text-white dark:hover:bg-white dark:hover:text-black"
            >
              <RefreshCw
                size={14}
                className={`mr-2 ${refreshing ? "animate-spin" : ""}`}
              />
              {refreshing ? "Retrying..." : "Retry"}
            </Button>
          </div>
        )}

        {/* ================= SUMMARY ================= */}

        <section>
          {/* Section Heading */}
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-black dark:text-white">
                System Overview
              </h2>

              <p className="text-xs text-black/60 dark:text-white/60">
                Current network statistics
              </p>
            </div>

            <span className="rounded-lg border border-black/10 bg-black/[0.04] px-3 py-1.5 text-xs font-semibold text-black/70 dark:border-white/15 dark:bg-white/[0.06] dark:text-white/70">
              Overview
            </span>
          </div>

          {/* Summary Cards */}
          {loading && !data ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <SummarySkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              <SummaryCard
                title="Computers"
                value={totalPCs}
                icon={<Monitor size={22} />}
                color="blue"
              />

              <SummaryCard
                title="Online PCs"
                value={online}
                icon={<Wifi size={22} />}
                color="green"
              />

              <SummaryCard
                title="Offline PCs"
                value={offline}
                icon={<WifiOff size={22} />}
                color="red"
              />

              <SummaryCard
                title="Total ADV Files"
                value={totalFiles.toLocaleString()}
                icon={<FileText size={22} />}
                color="peach"
              />

              <SummaryCard
                title="Average Files"
                value={Math.floor(totalFiles / 39).toLocaleString()}
                icon={<Calculator size={22} />}
                color="purple"
              />
            </div>
          )}
        </section>

        {/* ================= PC MONITORING ================= */}

        <section>
          {/* Section Header */}

          <div className="mb-5 rounded-2xl border border-black/10 bg-white p-4 text-black shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-black dark:text-white sm:p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-black/[0.04] text-black dark:border-white/10 dark:bg-white/[0.08] dark:text-white">
                  <Monitor size={23} />
                </div>

                <div className="space-y-1">
                  <h2 className="text-lg font-extrabold text-black dark:text-white">
                    Computer Monitoring
                  </h2>

                  <p className="text-xs text-black/60 dark:text-white/60">
                    Live status of all connected computers
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
                    <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                      <span className="h-2 w-2 rounded-full bg-red-500" />
                      0–5 Files: Low
                    </span>

                    <span className="flex items-center gap-1 text-orange-500 dark:text-orange-400">
                      <span className="h-2 w-2 rounded-full bg-orange-500" />
                      6–10 Files: Warning
                    </span>

                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Above 10 Files: Complete
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid w-full grid-cols-2 gap-3 lg:w-auto">
                <StatusSummary label="Online" value={online} online />
                <StatusSummary label="Offline" value={offline} online={false} />
              </div>
            </div>
          </div>

          {/* PC Grid */}

          {loading && !data ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-8">
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-black/10 bg-white p-3 dark:border-white/10 dark:bg-black"
                >
                  <PCSkeleton />
                </div>
              ))}
            </div>
          ) : data && data.pcs.length > 0 ? (
            <>
              <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-8">
                {data.pcs.map((pc) => (
                  <div
                    key={pc.name}
                    onClick={() => handlePCClick(pc)}
                    className="cursor-pointer"
                  >
                    <PCCard pc={pc} />
                  </div>
                ))}
              </div>

              <PCDetailsDialog
                pc={selectedPC}
                open={detailsOpen}
                onOpenChange={setDetailsOpen}
              />
            </>
          ) : (
            !error && (
              <Card className="rounded-2xl border border-black/10 bg-white py-14 text-center text-black dark:border-white/10 dark:bg-black dark:text-white">
                <CardContent>
                  <Monitor
                    className="mx-auto mb-3 text-black/50 dark:text-white/50"
                    size={42}
                  />

                  <h3 className="font-bold text-black dark:text-white">
                    No Computers Found
                  </h3>

                  <p className="mt-1 text-sm text-black/60 dark:text-white/60">
                    No computer data is currently available.
                  </p>
                </CardContent>
              </Card>
            )
          )}
        </section>

        {/* ================= FOOTER ================= */}

        {data && (
          <footer className="rounded-2xl border border-black/10 bg-white p-4 text-black shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-black dark:text-white sm:p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-black/[0.04] text-black dark:border-white/10 dark:bg-white/[0.08] dark:text-white">
                  <Clock1 size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-black/60 dark:text-white/60">
                    Last Data Update
                  </p>

                  <p className="mt-1 break-words text-sm font-bold text-black dark:text-white">
                    {new Date(data.checkedAt).toLocaleString()}
                  </p>

                  <p className="mt-1 text-[11px] text-black/50 dark:text-white/50">
                    © {new Date().getFullYear()} Auto Dashboard
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="outline"
                  className="gap-2 rounded-xl border-black/15 bg-black/[0.04] p-5 text-xs text-black dark:border-white/15 dark:bg-white/[0.06] dark:text-white"
                >
                  <RefreshCw size={13} />
                  Auto refresh: 30s
                </Badge>

                <Badge
                  variant="outline"
                  className="gap-2 rounded-xl border-black/15 bg-black/[0.04] p-5 text-xs text-black dark:border-white/15 dark:bg-white/[0.06] dark:text-white"
                >
                  <Clock1 size={13} />
                  Next refresh: {countdown}s
                </Badge>
              </div>
            </div>
          </footer>
        )}
      </div>
    </main>
  );
}

/* ============================================
   SUMMARY CARD
============================================ */

type SummaryCardProps = {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: "blue" | "green" | "red" | "peach" | "purple";
};

function SummaryCard({ title, value, icon, color }: SummaryCardProps) {
  const iconColors = {
    blue: "text-black dark:text-white",
    green: "text-green-600 dark:text-green-400",
    red: "text-red-600 dark:text-red-400",
    peach: "text-black dark:text-white",
    purple: "text-black dark:text-white",
  };

  return (
    <Card className="group relative h-36 overflow-hidden rounded-2xl border border-black/10 bg-white text-black shadow-sm transition-all duration-500 ease-out hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 dark:border-white/10 dark:bg-black dark:text-white">
      {/* Background Glow */}
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/10 opacity-0 blur-2xl transition-all duration-700 group-hover:scale-[2] group-hover:opacity-100" />

      <CardContent className="relative flex items-center justify-between gap-2 p-3 sm:p-4">
        {/* Card Information */}
        <div className="relative z-10 min-w-0 transition-transform duration-500 group-hover:translate-x-1">
          <p className="truncate text-xs font-semibold text-black/60 transition-colors duration-300 group-hover:text-primary dark:text-white/60 sm:text-sm">
            {title}
          </p>

          <h3
            className={`mt-3 break-words text-2xl font-extrabold tracking-tight transition-all duration-500 group-hover:scale-110 ${iconColors[color]}`}
          >
            {value}
          </h3>
        </div>

        {/* Animated Icon */}
        <div
          className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-black/[0.04] transition-all duration-500 ease-out group-hover:rotate-2 group-hover:scale-125 group-hover:border-primary/30 group-hover:bg-primary/10 dark:border-white/10 dark:bg-white/[0.08] sm:h-12 sm:w-12 ${iconColors[color]}`}
        >
          {icon}
        </div>
      </CardContent>

      {/* Bottom Animated Indicator */}
      <div className="absolute bottom-0 left-0 h-1 w-0 rounded-r-full bg-primary transition-all duration-700 ease-out group-hover:w-full" />

      {/* Hover Shine Effect */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/[0.04] to-transparent transition-transform duration-1000 group-hover:translate-x-full dark:via-white/[0.06]" />
    </Card>
  );
}

/* ============================================
   STATUS SUMMARY
============================================ */

function StatusSummary({
  label,
  value,
  online,
}: {
  label: string;
  value: number;
  online: boolean;
}) {
  return (
    //  <div className="flex items-center gap-2 text-gray-500 rounded-full px-4 py-2">
    //           <div className="relative inline-flex size-3.5 items-center justify-center">
    //             <span
    //               className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
    //                 isOnline ? "animate-ping bg-green-500" : "bg-red-400"
    //               }`}
    //             />

    //             <span
    //               className={`relative inline-flex size-2 rounded-full ${
    //                 isOnline ? "bg-green-600" : "bg-red-500"
    //               }`}
    //             />
    //           </div>
    //         </div>

    <div
      className={`flex items-center gap-2 rounded-xl border px-5 py-1.5 ${
        online
          ? "border-green-500/20 bg-green-50 text-green-700 dark:border-green-500/20 dark:bg-green-950/30 dark:text-green-400"
          : "border-red-500/20 bg-red-50 text-red-700 dark:border-red-500/20 dark:bg-red-950/30 dark:text-red-400"
      }`}
    >
      {online ? (
        <Wifi size={18} className="shrink-0" />
      ) : (
        <WifiOff size={18} className="shrink-0" />
      )}

      <span className="whitespace-nowrap text-sm font-medium">{label}</span>

      <span className="ml-auto text-lg font-bold tabular-nums">{value}</span>
    </div>
  );
}

/* ============================================
   PC CARD
============================================ */

function PCCard({ pc }: { pc: PC }) {
  const isOnline = pc.status?.trim().toLowerCase() === "online";

  const openExplorer = async () => {
    if (pc.status?.trim().toLowerCase() !== "online") return;

    try {
      const response = await fetch("http://127.0.0.1:4317/open", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ pcName: pc.name }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to open folder");
      }
    } catch (error) {
      console.error("Explorer error:", error);
      alert(error instanceof Error ? error.message : "Explorer helper error");
    }
  };

  return (
    <Card
      className={`group min-w-0 overflow-hidden rounded-xl border shadow-sm transition-all duration-300 ${
        isOnline
          ? "cursor-pointer border-black/10 bg-white text-black hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-black dark:text-white"
          : "cursor-not-allowed border-red-300/50 bg-white text-black dark:border-red-400/30 dark:bg-black dark:text-white"
      }`}
    >
      {/* <Card
      // onClick={openExplorer}
      role="button"
      tabIndex={isOnline ? 0 : -1}
      title={
        isOnline
          ? `Open \\\\${pc.name}\\d$\\ORIGNAL FILE`
          : `${pc.name} is offline`
      }
      className={`group min-w-0 overflow-hidden rounded-xl border shadow-sm transition-all duration-300 ${
        isOnline
          ? "cursor-pointer border-black/10 bg-white text-black hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-black dark:text-white"
          : "cursor-not-allowed border-red-300/50 bg-white text-black dark:border-red-400/30 dark:bg-black dark:text-white"
      }`}
    > */}
      <CardContent className="flex min-w-0 flex-col gap-3">
        {/* PC Name */}
        <div className="flex min-w-0 items-center gap-2">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
              isOnline
                ? "text-black dark:text-white"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            <Monitor size={18} />
          </div>

          <h3
            title={pc.name}
            className={`min-w-0 flex-1 truncate text-xs font-extrabold sm:text-sm ${
              isOnline
                ? "text-black dark:text-white"
                : "text-red-700 dark:text-red-400"
            }`}
          >
            {pc.name}
          </h3>
        </div>

        {/* Status */}
        <div className="flex min-w-0 items-center justify-between gap-1">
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
              >
                {/* {isOnline ? "Online" : "Offline"} */}
              </span>
            </div>
          </div>

          {/* <div className="flex min-w-0 items-center gap-1.5">
            <span
              className={`relative h-2 w-2 shrink-0 rounded-full ${
                isOnline ? "bg-green-500" : "bg-red-500"
              }`}
            >
              {isOnline && (
                <span className="absolute inset-0 animate-ping rounded-full bg-green-400 opacity-75" />
              )}
            </span>

            <span
              className={`truncate text-[10px] font-bold ${
                isOnline
                  ? "text-green-700 dark:text-green-400"
                  : "text-red-700 dark:text-red-400"
              }`}
            >
              {isOnline ? "Online" : "Offline"}
            </span>
          </div> */}

          <span
            className={`shrink-0 rounded-full px-1.5 py-1 text-[9px] font-bold ${
              isOnline
                ? "bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-400"
                : "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400"
            }`}
          >
            {isOnline ? "Active" : "Inactive"}
          </span>
        </div>

        {/* File Count */}
        <div
          className={`flex min-w-0 items-center justify-between gap-1 rounded-lg border p-2 ${
            isOnline
              ? "border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.05]"
              : "border-red-300/30 bg-red-50 dark:border-red-400/20 dark:bg-red-950/20"
          }`}
        >
          <div className="flex min-w-0 items-center gap-1">
            <FileText
              size={14}
              className={
                isOnline
                  ? "shrink-0 text-black/60 dark:text-white/60"
                  : "shrink-0 text-red-600 dark:text-red-400"
              }
            />

            <span
              className={`truncate text-[10px] font-bold ${
                isOnline
                  ? "text-black/60 dark:text-white/60"
                  : "text-red-700 dark:text-red-400"
              }`}
            >
              ADV File
            </span>
          </div>

          <span
            className={`shrink-0 text-3xl font-extrabold tabular-nums ${
              pc.advCount <= 5
                ? "text-red-600 dark:text-red-400"
                : pc.advCount <= 15
                  ? "text-orange-500 dark:text-orange-400"
                  : "text-black dark:text-white"
            }`}
          >
            {pc.advCount.toLocaleString()}
          </span>
        </div>

        {/* File Warning */}
        {pc.advCount <= 5 ? (
          <div className="flex items-center gap-1 text-sm font-semibold text-red-600 dark:text-red-400">
            <AlertCircle size={14} />
            Vary Low file count
          </div>
        ) : pc.advCount <= 15 ? (
          <div className="flex items-center gap-1 text-sm font-semibold text-orange-500 dark:text-orange-400">
            <AlertCircle size={14} />
            Low file count
          </div>
        ) : (
          <div className="flex items-center gap-1 text-sm font-semibold text-green-600 dark:text-green-400">
            <CheckCircle2 size={14} />
            Complete Files
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ============================================
   SUMMARY SKELETON
============================================ */

function SummarySkeleton() {
  return (
    <Card className="overflow-hidden rounded-2xl border border-black/10 bg-white dark:border-white/10 dark:bg-black">
      <CardContent className="min-h-[125px] animate-pulse p-4">
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-4 w-24 rounded-md bg-black/10 dark:bg-white/10" />
          <Skeleton className="h-11 w-11 rounded-xl bg-black/10 dark:bg-white/10" />
        </div>

        <Skeleton className="mt-5 h-8 w-20 rounded-lg bg-black/10 dark:bg-white/10" />
      </CardContent>
    </Card>
  );
}

/* ============================================
   PC SKELETON
============================================ */

function PCSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 shrink-0 rounded-lg bg-black/10 dark:bg-white/10" />
        <div className="h-4 min-w-0 flex-1 rounded-full bg-black/10 dark:bg-white/10" />
      </div>

      <div className="flex items-center justify-between">
        <div className="h-3 w-14 rounded-full bg-black/10 dark:bg-white/10" />
        <div className="h-5 w-12 rounded-full bg-black/10 dark:bg-white/10" />
      </div>

      <div className="h-px bg-black/10 dark:bg-white/10" />

      <div className="flex items-center justify-between rounded-lg bg-black/[0.04] p-2 dark:bg-white/[0.05]">
        <div className="h-3 w-10 rounded-full bg-black/10 dark:bg-white/10" />
        <div className="h-5 w-8 rounded-md bg-black/10 dark:bg-white/10" />
      </div>
    </div>
  );
}
