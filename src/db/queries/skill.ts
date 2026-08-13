import { driver } from "@/lib/cognodb";

export async function getSkill(id: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (skill:Skill {id: $id})

      OPTIONAL MATCH (developer:Developer)-[:HAS_SKILL]->(skill)

      OPTIONAL MATCH (project:Project)-[:USES]->(skill)

      RETURN
        skill,
        collect(DISTINCT developer) AS developers,
        collect(DISTINCT project) AS projects
      `,
      { id },
    );

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];

    const skill = record.get("skill");
    const developers = record.get("developers");
    const projects = record.get("projects");

    return {
      ...skill.properties,

      developers: developers
        .filter(Boolean)
        .map((developer: typeof skill) => developer.properties),

      projects: projects
        .filter(Boolean)
        .map((project: typeof skill) => project.properties),
    };
  } finally {
    await session.close();
  }
}

export async function getPopularSkills() {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (developer:Developer)-[:HAS_SKILL]->(skill:Skill)

      RETURN
        skill {
          .id,
          .name
        } AS skill,
        count(DISTINCT developer) AS developerCount

      ORDER BY developerCount DESC, skill.name
      LIMIT 6
      `,
    );

    return result.records.map((record) => ({
      ...record.get("skill"),
      developerCount: record.get("developerCount").toNumber(),
    }));
  } finally {
    await session.close();
  }
}
