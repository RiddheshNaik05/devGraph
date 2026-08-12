import { NextResponse } from "next/server";
import { getSkill } from "@/db/queries/skill";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const skill = await getSkill(id);

    if (!skill) {
      return NextResponse.json({ message: "Skill not found" }, { status: 404 });
    }

    return NextResponse.json({
      skill,
    });
  } catch (error) {
    console.error("Skill API error:", error);

    return NextResponse.json(
      {
        message: "Unable to fetch skill",
      },
      { status: 500 },
    );
  }
}
