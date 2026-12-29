export interface FileInfo {
  name: string;
  path: string;
  size: number;
  modified: string;
}

export interface PCReport {
  pcName: string;
  total: number;
  today: number;
  files: FileInfo[];
  errors: string[];
  available: boolean;
  scanTime: number;
}

export interface ServerResult {
  server: string;
  status: "Available" | "Unavailable";
  accessTime: number;
  scanTime: number;
  totalIniFiles: number;
  todayFiles: number;
  todayFileDetails: FileInfo[];
  scanComplete: boolean;
  scanErrors: string[];
  error?: string;
}

export interface ScanResult {
  success: boolean;
  message: string;
  generatedAt: string;
  scanDate: string;
  totalScanTime: number;
  summary: {
    totalServers: number;
    totalServersAvailable: number;
    totalServersUnavailable: number;
    totalIniFiles: number;
    totalTodayFiles: number;
  };
  unavailableServers: string[];
  errors: string[];
  servers: ServerResult[];
}


export interface CachedReportData {
  generatedAt: string;
  servers: PCReport[];
  totalServers: number;
  totalIniFiles: number;
  totalServersAvailable: number;
  totalServersUnavailable: number;
}
