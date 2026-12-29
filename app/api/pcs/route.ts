
import { NextResponse } from "next/server";
import { readdir, stat } from "fs/promises";
import path from "path";

interface ADVFile {
  fileName: string;
  filePath: string;
  fileSize: number;
  extension: string;
}

interface PCResult {
  name: string;
  status: "Online" | "Offline";
  advCount: number;
  advFiles: ADVFile[];
  scanTime: number;
  error?: string;
}

const PC_LIST = Array.from(
  { length: 39 },
  (_, i) => `AUTO${i + 1}`
);

const SOURCE_FOLDER = String.raw`d$\ORIGNAL FILE`;

const CONCURRENCY = 8;

async function checkPC(name: string): Promise<PCResult> {
  const startTime = Date.now();

  const folder = `\\\\${name}\\${SOURCE_FOLDER}`;

  try {
    const files = await readdir(folder, {
      withFileTypes: true,
    });

    const advEntries = files.filter(
      (file) =>
        file.isFile() &&
        path.extname(file.name).toLowerCase() === ".adv"
    );

    const advFiles: ADVFile[] = await Promise.all(
      advEntries.map(async (file) => {
        const fullPath = path.join(folder, file.name);

        try {
          const fileStats = await stat(fullPath);

          return {
            fileName: file.name,
            filePath: fullPath,
            fileSize: fileStats.size,
            extension: ".adv",
          };
        } catch {
          return {
            fileName: file.name,
            filePath: fullPath,
            fileSize: 0,
            extension: ".adv",
          };
        }
      })
    );

    return {
      name,
      status: "Online",
      advCount: advFiles.length,
      advFiles,
      scanTime: Date.now() - startTime,
    };
  } catch (error) {
    return {
      name,
      status: "Offline",
      advCount: 0,
      advFiles: [],
      scanTime: Date.now() - startTime,
      error:
        error instanceof Error
          ? error.message
          : "Unknown network error",
    };
  }
}

async function checkAllPCs(): Promise<PCResult[]> {
  const results: PCResult[] = new Array(PC_LIST.length);

  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (true) {
      const index = nextIndex++;

      if (index >= PC_LIST.length) return;

      results[index] = await checkPC(PC_LIST[index]);
    }
  }

  await Promise.all(
    Array.from(
      { length: Math.min(CONCURRENCY, PC_LIST.length) },
      () => worker()
    )
  );

  return results;
}

export async function GET() {
  const startTime = Date.now();

  try {
    const pcs = await checkAllPCs();

    const online = pcs.filter(
      (pc) => pc.status === "Online"
    );

    const offline = pcs.filter(
      (pc) => pc.status === "Offline"
    );

    const totalAdvFiles = pcs.reduce(
      (sum, pc) => sum + pc.advCount,
      0
    );

    return NextResponse.json(
      {
        success: true,
        message:
          offline.length > 0
            ? "PC check completed with some errors"
            : "All PCs checked successfully",

        checkedAt: new Date().toISOString(),

        totalScanTime: Date.now() - startTime,

        summary: {
          totalPCs: pcs.length,
          online: online.length,
          offline: offline.length,
          totalAdvFiles,
        },

        pcs,

        errors: offline.map(
          (pc) => `${pc.name}: ${pc.error}`
        ),
      },
      {
        status: 200,
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error("PC Status API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to check PCs",
      },
      { status: 500 }
    );
  }
}
