import { driver } from "@/lib/cognodb";

export async function getProject(id: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (project:Project {id: $id})

      OPTIONAL MATCH (developer:Developer)-[:WORKED_ON]->(project)

      OPTIONAL MATCH (project)-[:USES]->(skill:Skill)

      RETURN
        project,
        collect(DISTINCT developer) AS developers,
        collect(DISTINCT skill) AS skills
      `,
      { id },
    );

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];

    const project = record.get("project");
    const developers = record.get("developers");
    const skills = record.get("skills");

    return {
      ...project.properties,

      developers: developers
        .filter(Boolean)
        .map((developer: typeof project) => developer.properties),

      skills: skills
        .filter(Boolean)
        .map((skill: typeof project) => skill.properties),
    };
  } finally {
    await session.close();
  }
}
