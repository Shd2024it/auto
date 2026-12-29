
import fs from "fs/promises";
import path from "path";
import { SOURCE_PATH } from "./config";
import { isSelectedDate } from "./date-utils";
import type { PCReport, FileInfo } from "./types";

const CACHE_DURATION = 5 * 60 * 1000;

interface PCInventory {
  files: FileInfo[];
  errors: string[];
  available: boolean;
  scanTime: number;
  timestamp: number;
}

// Cache all discovered files, regardless of date.
const globalCache = globalThis as typeof globalThis & {
  pcInventoryCache?: Map<string, PCInventory>;
  pcInventoryPending?: Map<string, Promise<PCInventory>>;
};

const inventoryCache =
  (globalCache.pcInventoryCache ??= new Map<string, PCInventory>());

const inventoryPending =
  (globalCache.pcInventoryPending ??= new Map<string, Promise<PCInventory>>());

async function scanPCInventory(pcName: string): Promise<PCInventory> {
  const startTime = Date.now();

  const sourceDir = `\\\\${pcName}\\${SOURCE_PATH}`;

  const inventory: PCInventory = {
    files: [],
    errors: [],
    available: false,
    scanTime: 0,
    timestamp: Date.now(),
  };

  async function scan(directory: string): Promise<void> {
    let entries;

    try {
      entries = await fs.readdir(directory, {
        withFileTypes: true,
      });

      if (directory === sourceDir) {
        inventory.available = true;
      }
    } catch (error) {
      inventory.errors.push(
        `${directory}: ${
          error instanceof Error ? error.message : "Directory read failed"
        }`
      );
      return;
    }

    const directories: string[] = [];
    const fileEntries: { name: string; fullPath: string }[] = [];

    for (const entry of entries) {
      if (entry.isSymbolicLink()) continue;

      const fullPath = path.win32.join(directory, entry.name);

      if (entry.isDirectory()) {
        directories.push(fullPath);
      } else if (
        entry.isFile() &&
        path.win32.extname(entry.name).toLowerCase() === ".ini"
      ) {
        fileEntries.push({
          name: entry.name,
          fullPath,
        });
      }
    }

    // Read file metadata in parallel.
    const fileResults = await Promise.all(
      fileEntries.map(async (file) => {
        try {
          const stats = await fs.stat(file.fullPath);

          return {
            name: file.name,
            path: path.win32.relative(sourceDir, file.fullPath),
            size: stats.size,
            modified: stats.mtime.toISOString(),
          } satisfies FileInfo;
        } catch (error) {
          inventory.errors.push(
            `${file.fullPath}: ${
              error instanceof Error
                ? error.message
                : "File access failed"
            }`
          );

          return null;
        }
      })
    );

    inventory.files.push(
      ...fileResults.filter(
        (file): file is FileInfo => file !== null
      )
    );

    // Scan subdirectories.
    for (const subdirectory of directories) {
      await scan(subdirectory);
    }
  }

  await scan(sourceDir);

  inventory.files.sort(
    (a, b) =>
      new Date(b.modified).getTime() -
      new Date(a.modified).getTime()
  );

  inventory.scanTime = Date.now() - startTime;
  inventory.timestamp = Date.now();

  return inventory;
}

export async function scanPC(
  pcName: string,
  selectedDate: string,
  forceRefresh = false
): Promise<PCReport> {
  const cached = inventoryCache.get(pcName);

  let inventory: PCInventory;

  if (
    !forceRefresh &&
    cached &&
    Date.now() - cached.timestamp < CACHE_DURATION
  ) {
    inventory = cached;
  } else {
    let pending = inventoryPending.get(pcName);

    if (!pending) {
      pending = scanPCInventory(pcName);
      inventoryPending.set(pcName, pending);
    }

    try {
      inventory = await pending;
      inventoryCache.set(pcName, inventory);
    } finally {
      if (inventoryPending.get(pcName) === pending) {
        inventoryPending.delete(pcName);
      }
    }
  }

  // Instant filtering from cached metadata.
  const filteredFiles = inventory.files.filter((file) =>
    isSelectedDate(new Date(file.modified), selectedDate)
  );

  return {
    pcName,
    total: inventory.files.length,
    today: filteredFiles.length,
    files: filteredFiles,
    errors: inventory.errors,
    available: inventory.available,
    scanTime: inventory === cached ? 0 : inventory.scanTime,
  };
}

// Clear cache when manually refreshing.
export function clearPCInventoryCache(pcName?: string): void {
  if (pcName) {
    inventoryCache.delete(pcName);
  } else {
    inventoryCache.clear();
  }
}
