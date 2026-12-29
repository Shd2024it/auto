import { MAX_CONCURRENT_SCANS, SOURCE_HOSTS } from "./config";
import { scanPC } from "./scan-pc";
import type { PCReport, ScanResult, ServerResult } from "./types";

export async function scanAllPCs(
  selectedDate: string
): Promise<ScanResult> {
  const startTime = Date.now();
  const pcSummary: PCReport[] = new Array(SOURCE_HOSTS.length);
  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (true) {
      const index = nextIndex++;
      if (index >= SOURCE_HOSTS.length) return;

      const pcName = SOURCE_HOSTS[index];

      try {
        pcSummary[index] = await scanPC(pcName, selectedDate);
      } catch (error) {
        pcSummary[index] = {
          pcName,
          total: 0,
          today: 0,
          files: [],
          errors: [
            error instanceof Error ? error.message : "Unexpected scan error",
          ],
          available: false,
          scanTime: 0,
        };
      }
    }
  }

  const workerCount = Math.min(MAX_CONCURRENT_SCANS, SOURCE_HOSTS.length);

  await Promise.all(
    Array.from({ length: workerCount }, () => worker())
  );

  const servers: ServerResult[] = pcSummary.map((pc) => ({
    server: pc.pcName,
    status: pc.available ? "Available" : "Unavailable",
    accessTime: pc.scanTime,
    scanTime: pc.scanTime,
    totalIniFiles: pc.total,
    todayFiles: pc.today,
    todayFileDetails: pc.files,
    scanComplete: pc.errors.length === 0,
    scanErrors: pc.errors,
    error: pc.available
      ? pc.errors[0]
      : pc.errors[0] || "Connection unavailable",
  }));

  const availableServers = servers.filter(
    (server) => server.status === "Available"
  );
  const unavailableServers = servers.filter(
    (server) => server.status === "Unavailable"
  );

  const errors = servers.flatMap((server) =>
    server.scanErrors.map((error) => `${server.server}: ${error}`)
  );

  return {
    success: true,
    message:
      errors.length > 0
        ? "Scan completed with some errors"
        : "All server scans completed successfully",
    generatedAt: new Date().toISOString(),
    scanDate: selectedDate,
    totalScanTime: Date.now() - startTime,
    summary: {
      totalServers: servers.length,
      totalServersAvailable: availableServers.length,
      totalServersUnavailable: unavailableServers.length,
      totalIniFiles: servers.reduce(
        (sum, server) => sum + server.totalIniFiles,
        0
      ),
      totalTodayFiles: servers.reduce(
        (sum, server) => sum + server.todayFiles,
        0
      ),
    },
    unavailableServers: unavailableServers.map((server) => server.server),
    errors,
    servers,
  };
}
