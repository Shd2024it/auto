import { NextRequest, NextResponse } from "next/server";
import { getTodayDate, isValidDate } from "@/lib/reports/date-utils";
import { scanAllPCs } from "@/lib/reports/scan-all";

const CACHE_DURATION = 5 * 60 * 1000;

// Server memory cache
type CacheEntry = {
  data: any;
  timestamp: number;
};

const globalCache = globalThis as typeof globalThis & {
  reportCache?: Map<string, CacheEntry>;
  reportPending?: Map<string, Promise<any>>;
};

const reportCache = (globalCache.reportCache ??= new Map<string, CacheEntry>());

const reportPending = (globalCache.reportPending ??= new Map<
  string,
  Promise<any>
>());

export async function GET(request: NextRequest) {
  const apiStartTime = Date.now();

  try {
    const selectedDate =
      request.nextUrl.searchParams.get("date") || getTodayDate();

    const forceRefresh = request.nextUrl.searchParams.get("refresh") === "true";

    if (!isValidDate(selectedDate)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid date. Use YYYY-MM-DD.",
        },
        { status: 400 },
      );
    }

    // Check memory cache
    const cached = reportCache.get(selectedDate);

    if (
      !forceRefresh &&
      cached &&
      Date.now() - cached.timestamp < CACHE_DURATION
    ) {
      return NextResponse.json(
        {
          ...cached.data,
          cached: true,
          apiTime: Date.now() - apiStartTime,
        },
        {
          headers: {
            "Cache-Control": "no-store",
          },
        },
      );
    }

    // Prevent duplicate simultaneous scans
    let scanPromise = reportPending.get(selectedDate);

    if (!scanPromise) {
      scanPromise = scanAllPCs(selectedDate);
      reportPending.set(selectedDate, scanPromise);
    }

    try {
      const result = await scanPromise;

      const responseData = {
        ...result,
        success: true,
        selectedDate,
        generatedAt: new Date().toISOString(),
        cached: false,
      };

      // Save in server memory
      reportCache.set(selectedDate, {
        data: responseData,
        timestamp: Date.now(),
      });

      return NextResponse.json(
        {
          ...responseData,
          apiTime: Date.now() - apiStartTime,
        },
        {
          headers: {
            "Cache-Control": "no-store",
          },
        },
      );
    } finally {
      reportPending.delete(selectedDate);
    }
  } catch (error) {
    console.error("Report API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Unable to scan computers.",
        generatedAt: new Date().toISOString(),
        apiTime: Date.now() - apiStartTime,
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }
}
