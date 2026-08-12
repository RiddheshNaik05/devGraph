import { NextResponse } from "next/server";
import { getProject } from "@/db/queries/project";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const project = await getProject(id);

    if (!project) {
      return NextResponse.json(
        { message: "Project not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      project,
    });
  } catch (error) {
    console.error("Project API error:", error);

    return NextResponse.json(
      {
        message: "Unable to fetch project",
      },
      { status: 500 },
    );
  }
}
