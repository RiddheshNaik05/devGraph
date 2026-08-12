import { driver } from "@/lib/cognodb";

export async function searchGraph(query: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      CALL {
        MATCH (d:Developer)
        WHERE toLower(d.name) CONTAINS toLower($query)
        RETURN
          "developer" AS type,
          d.id AS id,
          d.name AS name,
          d.role AS description

        UNION

        MATCH (s:Skill)
        WHERE toLower(s.name) CONTAINS toLower($query)
        RETURN
          "skill" AS type,
          s.id AS id,
          s.name AS name,
          s.category AS description

        UNION

        MATCH (p:Project)
        WHERE toLower(p.name) CONTAINS toLower($query)
        RETURN
          "project" AS type,
          p.id AS id,
          p.name AS name,
          p.description AS description
      }

      RETURN type, id, name, description
      ORDER BY name
      LIMIT 20
      `,
      { query },
    );

    return result.records.map((record) => ({
      type: record.get("type"),
      id: record.get("id"),
      name: record.get("name"),
      description: record.get("description"),
    }));
  } finally {
    await session.close();
  }
}
