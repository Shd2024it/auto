
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // TODO: Save the message to your database
    // or send it to your support email.

    console.log("New Contact Message:", {
      name,
      email,
      subject,
      message,
    });

    return NextResponse.json({
      success: true,
      message: "Message received successfully",
    });

  } catch {
    return NextResponse.json(
      { message: "Unable to process your request" },
      { status: 500 }
    );
  }
}
