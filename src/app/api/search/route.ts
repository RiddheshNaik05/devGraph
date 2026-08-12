import { NextResponse } from "next/server";
import { searchGraph } from "@/db/queries/search";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();

  if (!query) {
    return NextResponse.json([]);
  }

  try {
    const results = await searchGraph(query);

    return NextResponse.json(results);
  } catch (error) {
    console.error("Search failed:", error);

    return NextResponse.json(
      {
        message: "Unable to search DevGraph",
      },
      { status: 503 },
    );
  }
}
