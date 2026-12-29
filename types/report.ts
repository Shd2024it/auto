export interface FileInfo {
  name: string;
  size: number;
  modified: string;
}

export interface ServerResult {
  server: string;
  status: "Available" | "Unavailable";
  accessTime: number;
  scanTime?: number;
  totalIniFiles: number;
  todayFiles: number;
  todayFileDetails: FileInfo[];
  scanComplete?: boolean;
  scanErrors?: string[];
  error?: string;
  advFiles?: AdvFile[];
  
}

export interface ReportData {
  success: boolean;
  message?: string;
  generatedAt: string;
  scanDate?: string;
  summary: any;
  unavailableServers: string[];
  servers: ServerResult[];
}

export interface AdvFile {
  fileName: string;
  fileSize: number;
}

export type StatusFilter = "all" | "online" | "offline";
