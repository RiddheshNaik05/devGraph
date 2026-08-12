import { driver } from "@/lib/cognodb";

export async function getDeveloperRecommendations(developerId: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (target:Developer {id: $developerId})
            -[:WORKED_ON]->
            (project:Project)
            -[:USES]->
            (skill:Skill)
            <-[:HAS_SKILL]-
            (candidate:Developer)

      WHERE candidate.id <> target.id

      WITH
        candidate,
        collect(DISTINCT skill.name) AS relevantSkills,
        count(DISTINCT project) AS relatedProjects

      RETURN
        candidate {
          .id,
          .name,
          .role,
          .location,
          .experience
        } AS developer,
        relevantSkills,
        relatedProjects

      ORDER BY
        relatedProjects DESC,
        size(relevantSkills) DESC

      LIMIT 10
      `,
      { developerId },
    );

    return result.records.map((record) => ({
      developer: record.get("developer"),
      relevantSkills: record.get("relevantSkills"),
      relatedProjects: record.get("relatedProjects").toNumber(),
    }));
  } finally {
    await session.close();
  }
}
