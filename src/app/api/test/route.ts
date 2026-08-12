import { NextResponse } from "next/server";
import { driver } from "@/lib/cognodb";

export async function GET() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (d:Developer)
      RETURN d.name AS name
      ORDER BY d.name
    `);

    const developers = result.records.map((record) => record.get("name"));

    return NextResponse.json({
      count: developers.length,
      developers,
    });
  } catch (error) {
    console.error("Database query failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Database query failed",
      },
      { status: 503 },
    );
  } finally {
    await session.close();
  }
}
