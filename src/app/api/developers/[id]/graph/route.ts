import { NextResponse } from "next/server";
import { getDeveloperGraph } from "@/db/queries/developer";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const graph = await getDeveloperGraph(id);

    if (!graph) {
      return NextResponse.json(
        { message: "Developer not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(graph);
  } catch (error) {
    console.error("Developer graph API error:", error);

    return NextResponse.json(
      {
        message: "Unable to fetch developer graph",
      },
      { status: 500 },
    );
  }
}
