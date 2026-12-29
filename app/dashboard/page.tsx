"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ErrorAlert } from "@/components/error-alert";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardSummary } from "@/components/dashboard/dashboard-summary";
import { DashboardFooter } from "@/components/dashboard/dashboard-footer";
import { ServerMonitoring } from "@/components/dashboard/server-monitoring";
import type { ReportData, StatusFilter } from "@/types/report";

export default function DashboardPage() {
  const [report, setReport] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [todayDate, setTodayDate] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;

    setTodayDate(formattedDate);
    setSelectedDate(formattedDate);
  }, []);

  const fetchReport = useCallback(async () => {
    if (!selectedDate) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/reports?date=${encodeURIComponent(selectedDate)}`,
        {
          method: "GET",
          cache: "no-store",
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch report");
      }

      if (!data.summary || !Array.isArray(data.servers)) {
        throw new Error("Invalid report response from API");
      }

      setReport(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [selectedDate]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  const filteredServers = useMemo(() => {
    if (!report || !Array.isArray(report.servers)) return [];

    return report.servers.filter((server) => {
      const matchesSearch = (server.server ?? "")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "online" && server.status === "Available") ||
        (statusFilter === "offline" && server.status === "Unavailable");

      return matchesSearch && matchesStatus;
    });
  }, [report, search, statusFilter]);

  const available = report?.summary?.totalServersAvailable ?? 0;
  const unavailable = report?.summary?.totalServersUnavailable ?? 0;
  const totalPCs = report?.summary?.totalServers ?? 39;
  const totalFiles = report?.summary?.totalTodayFiles ?? 0;

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-[1700px] space-y-6 p-4 sm:p-6 lg:p-8">
        <DashboardHeader
          loading={loading}
          disabled={!selectedDate}
          onRefresh={fetchReport}
        />

        {error && <ErrorAlert key={error} error={error} />}

        <DashboardSummary
          totalPCs={totalPCs}
          available={available}
          unavailable={unavailable}
          totalFiles={totalFiles}
        />

        <ServerMonitoring
          servers={filteredServers}
          totalServers={report?.servers?.length ?? 0}
          totalPCs={totalPCs}
          available={available}
          unavailable={unavailable}
          loading={loading}
          selectedDate={selectedDate}
          todayDate={todayDate}
          search={search}
          statusFilter={statusFilter}
          onDateChange={setSelectedDate}
          onSearchChange={setSearch}
          onStatusChange={setStatusFilter}
        />

        <DashboardFooter />
      </div>
    </main>
  );
}
