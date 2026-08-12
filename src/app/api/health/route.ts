import { NextResponse } from "next/server";
import { driver } from "@/lib/cognodb";

export async function GET() {
  try {
    await driver.verifyConnectivity();

    return NextResponse.json({
      success: true,
      message: "Connected to CognoDB",
    });
  } catch (error) {
    console.error("CognoDB connection failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to connect to CognoDB",
      },
      { status: 503 },
    );
  }
}
