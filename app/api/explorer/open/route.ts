
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { pcName } = await request.json();

    if (
      typeof pcName !== "string" ||
      !/^AUTO([1-9]|[1-3][0-9])$/.test(pcName)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid PC name" },
        { status: 400 }
      );
    }

    const response = await fetch(
      "http://192.168.0.20:4317/open",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ pcName }),
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Explorer proxy error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Cannot connect to Explorer helper at 192.168.0.20",
      },
      { status: 502 }
    );
  }
}
