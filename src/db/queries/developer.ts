import type { Node } from "neo4j-driver";
import { driver } from "@/lib/cognodb";

type DeveloperListItem = {
  id: string;
  name: string;
  role: string;
  location: string;
  experience: number;
  skills: string[];
};

export async function getDeveloper(id: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (d:Developer {id: $id})

      OPTIONAL MATCH (d)-[:HAS_SKILL]->(skill:Skill)
      OPTIONAL MATCH (d)-[:WORKED_ON]->(project:Project)
      OPTIONAL MATCH (d)-[:WORKED_AT]->(company:Company)

      RETURN
        d,
        collect(DISTINCT skill) AS skills,
        collect(DISTINCT project) AS projects,
        collect(DISTINCT company) AS companies
      `,
      { id },
    );

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];

    const developerNode = record.get("d") as Node;
    const skillNodes = record.get("skills") as Node[];
    const projectNodes = record.get("projects") as Node[];
    const companyNodes = record.get("companies") as Node[];

    return {
      ...developerNode.properties,

      skills: skillNodes.filter(Boolean).map((skill) => skill.properties),

      projects: projectNodes
        .filter(Boolean)
        .map((project) => project.properties),

      companies: companyNodes
        .filter(Boolean)
        .map((company) => company.properties),
    };
  } finally {
    await session.close();
  }
}

export async function getDevelopers(): Promise<DeveloperListItem[]> {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (d:Developer)

      OPTIONAL MATCH (d)-[:HAS_SKILL]->(skill:Skill)

      RETURN
        d {
          .id,
          .name,
          .role,
          .location,
          .experience
        } AS developer,
        collect(DISTINCT skill.name) AS skills

      ORDER BY d.name
      `,
    );

    return result.records.map((record) => ({
      ...record.get("developer"),
      skills: record.get("skills").filter(Boolean),
    }));
  } finally {
    await session.close();
  }
}

export async function getDevelopersWithSharedSkills(developerId: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (target:Developer {id: $developerId})
            -[:HAS_SKILL]->
            (skill:Skill)
            <-[:HAS_SKILL]-
            (other:Developer)

      WHERE other.id <> target.id

      WITH
        other,
        collect(DISTINCT skill.name) AS sharedSkills

      RETURN
        other {
          .id,
          .name,
          .role,
          .location,
          .experience
        } AS developer,
        sharedSkills

      ORDER BY size(sharedSkills) DESC
      LIMIT 10
      `,
      { developerId },
    );

    return result.records.map((record) => ({
      developer: record.get("developer"),
      sharedSkills: record.get("sharedSkills"),
    }));
  } finally {
    await session.close();
  }
}

export async function getDevelopersWithSharedProjects(developerId: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (target:Developer {id: $developerId})
            -[:WORKED_ON]->
            (project:Project)
            <-[:WORKED_ON]-
            (other:Developer)

      WHERE other.id <> target.id

      WITH
        other,
        collect(DISTINCT project.name) AS sharedProjects

      RETURN
        other {
          .id,
          .name,
          .role,
          .location,
          .experience
        } AS developer,
        sharedProjects

      ORDER BY size(sharedProjects) DESC
      LIMIT 10
      `,
      { developerId },
    );

    return result.records.map((record) => ({
      developer: record.get("developer"),
      sharedProjects: record.get("sharedProjects"),
    }));
  } finally {
    await session.close();
  }
}

export async function getDeveloperGraph(id: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (developer:Developer {id: $id})

      OPTIONAL MATCH path =
        (developer)-[:HAS_SKILL|WORKED_ON*1..2]-(connected)

      RETURN
        developer,
        collect(DISTINCT connected) AS connected
      `,
      { id },
    );

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];

    const developer = record.get("developer");
    const connected = record.get("connected");

    return {
      developer: developer.properties,

      connected: connected.filter(Boolean).map((node: typeof developer) => ({
        labels: node.labels,
        ...node.properties,
      })),
    };
  } finally {
    await session.close();
  }
}
