// Computers to scan.
export const SOURCE_HOSTS = Array.from(
  { length: 39 },
  (_, index) => `AUTO${index + 1}`
);

// Relative administrative-share path.
export const SOURCE_PATH = String.raw`d$\PLANING OK\SaveResult`;

// Maximum number of computers scanned simultaneously.
export const MAX_CONCURRENT_SCANS = 8;
