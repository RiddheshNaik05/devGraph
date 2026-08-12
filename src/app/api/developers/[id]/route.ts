import { NextResponse } from "next/server";
import {
  getDeveloper,
  getDeveloperGraph,
  getDevelopersWithSharedProjects,
  getDevelopersWithSharedSkills,
} from "@/db/queries/developer";
import { getDeveloperRecommendations } from "@/db/queries/recommendations";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const [developer, graph, sharedSkills, sharedProjects, recommendations] =
      await Promise.all([
        getDeveloper(id),
        getDeveloperGraph(id),
        getDevelopersWithSharedSkills(id),
        getDevelopersWithSharedProjects(id),
        getDeveloperRecommendations(id),
      ]);

    if (!developer) {
      return NextResponse.json(
        { message: "Developer not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      developer,
      graph,
      sharedSkills,
      sharedProjects,
      recommendations,
    });
  } catch (error) {
    console.error("Failed to fetch developer:", error);

    return NextResponse.json(
      {
        message: "Unable to fetch developer data",
      },
      { status: 503 },
    );
  }
}
