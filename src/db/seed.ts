import { driver } from "../lib/cognodb";

const developers = [
  {
    id: "dev-sarah",
    name: "Sarah Chen",
    role: "Senior Frontend Engineer",
    location: "London",
    experience: 6,
  },
  {
    id: "dev-rahul",
    name: "Rahul Sharma",
    role: "Full Stack Engineer",
    location: "Bengaluru",
    experience: 5,
  },
  {
    id: "dev-priya",
    name: "Priya Patel",
    role: "Frontend Engineer",
    location: "Mumbai",
    experience: 4,
  },
  {
    id: "dev-alex",
    name: "Alex Morgan",
    role: "Backend Engineer",
    location: "Berlin",
    experience: 7,
  },
  {
    id: "dev-david",
    name: "David Wilson",
    role: "DevOps Engineer",
    location: "Manchester",
    experience: 8,
  },
  {
    id: "dev-emma",
    name: "Emma Thompson",
    role: "Product Engineer",
    location: "London",
    experience: 5,
  },
  {
    id: "dev-daniel",
    name: "Daniel Kim",
    role: "Full Stack Engineer",
    location: "Seoul",
    experience: 6,
  },
  {
    id: "dev-sofia",
    name: "Sofia Garcia",
    role: "Frontend Engineer",
    location: "Madrid",
    experience: 3,
  },
  {
    id: "dev-james",
    name: "James Miller",
    role: "Backend Engineer",
    location: "New York",
    experience: 9,
  },
  {
    id: "dev-aisha",
    name: "Aisha Khan",
    role: "Frontend Engineer",
    location: "Dubai",
    experience: 4,
  },
];

const skills = [
  { id: "skill-react", name: "React", category: "Frontend" },
  { id: "skill-typescript", name: "TypeScript", category: "Language" },
  { id: "skill-javascript", name: "JavaScript", category: "Language" },
  { id: "skill-nextjs", name: "Next.js", category: "Frontend" },
  { id: "skill-nodejs", name: "Node.js", category: "Backend" },
  { id: "skill-graphql", name: "GraphQL", category: "Backend" },
  { id: "skill-python", name: "Python", category: "Language" },
  { id: "skill-postgresql", name: "PostgreSQL", category: "Database" },
  { id: "skill-docker", name: "Docker", category: "DevOps" },
  { id: "skill-aws", name: "AWS", category: "Cloud" },
  { id: "skill-tailwind", name: "Tailwind CSS", category: "Frontend" },
  { id: "skill-jest", name: "Jest", category: "Testing" },
  { id: "skill-redis", name: "Redis", category: "Database" },
  { id: "skill-golang", name: "Go", category: "Language" },
  { id: "skill-kubernetes", name: "Kubernetes", category: "DevOps" },
];

const projects = [
  {
    id: "project-analytics",
    name: "Analytics Platform",
    description: "Real-time analytics and reporting platform.",
    year: 2025,
  },
  {
    id: "project-commerce",
    name: "E-commerce Dashboard",
    description: "Dashboard for managing online commerce operations.",
    year: 2024,
  },
  {
    id: "project-portal",
    name: "Customer Portal",
    description: "Self-service portal for customers and support teams.",
    year: 2025,
  },
  {
    id: "project-developer",
    name: "Developer Platform",
    description: "Internal platform for engineering teams.",
    year: 2024,
  },
  {
    id: "project-payments",
    name: "Payment System",
    description: "Scalable payment processing infrastructure.",
    year: 2023,
  },
  {
    id: "project-banking",
    name: "Mobile Banking App",
    description: "Digital banking experience for mobile users.",
    year: 2025,
  },
  {
    id: "project-healthcare",
    name: "Healthcare Dashboard",
    description: "Dashboard for monitoring healthcare data.",
    year: 2024,
  },
  {
    id: "project-ai",
    name: "AI Assistant",
    description: "AI-powered productivity assistant.",
    year: 2025,
  },
];

const companies = [
  {
    id: "company-acme",
    name: "Acme Technologies",
    industry: "Software",
  },
  {
    id: "company-nova",
    name: "Nova Labs",
    industry: "Technology",
  },
  {
    id: "company-vertex",
    name: "Vertex Systems",
    industry: "FinTech",
  },
  {
    id: "company-cloudworks",
    name: "CloudWorks",
    industry: "Cloud Infrastructure",
  },
  {
    id: "company-bright",
    name: "Bright Digital",
    industry: "Digital Services",
  },
];

async function seed() {
  const session = driver.session();

  try {
    console.log("🌱 Starting DevGraph seed...");

    // --------------------------------------------------
    // Constraints
    // --------------------------------------------------

    await session.run(`
      CREATE CONSTRAINT developer_id IF NOT EXISTS
      FOR (d:Developer)
      REQUIRE d.id IS UNIQUE
    `);

    await session.run(`
      CREATE CONSTRAINT skill_id IF NOT EXISTS
      FOR (s:Skill)
      REQUIRE s.id IS UNIQUE
    `);

    await session.run(`
      CREATE CONSTRAINT project_id IF NOT EXISTS
      FOR (p:Project)
      REQUIRE p.id IS UNIQUE
    `);

    await session.run(`
      CREATE CONSTRAINT company_id IF NOT EXISTS
      FOR (c:Company)
      REQUIRE c.id IS UNIQUE
    `);

    console.log("✓ Constraints created");

    // --------------------------------------------------
    // Developers
    // --------------------------------------------------

    await session.run(
      `
      UNWIND $developers AS developer
      MERGE (d:Developer {id: developer.id})
      SET
        d.name = developer.name,
        d.role = developer.role,
        d.location = developer.location,
        d.experience = developer.experience
      `,
      { developers },
    );

    console.log(`✓ ${developers.length} developers seeded`);

    // --------------------------------------------------
    // Skills
    // --------------------------------------------------

    await session.run(
      `
      UNWIND $skills AS skill
      MERGE (s:Skill {id: skill.id})
      SET
        s.name = skill.name,
        s.category = skill.category
      `,
      { skills },
    );

    console.log(`✓ ${skills.length} skills seeded`);

    // --------------------------------------------------
    // Projects
    // --------------------------------------------------

    await session.run(
      `
      UNWIND $projects AS project
      MERGE (p:Project {id: project.id})
      SET
        p.name = project.name,
        p.description = project.description,
        p.year = project.year
      `,
      { projects },
    );

    console.log(`✓ ${projects.length} projects seeded`);

    // --------------------------------------------------
    // Companies
    // --------------------------------------------------

    await session.run(
      `
      UNWIND $companies AS company
      MERGE (c:Company {id: company.id})
      SET
        c.name = company.name,
        c.industry = company.industry
      `,
      { companies },
    );

    console.log(`✓ ${companies.length} companies seeded`);

    // --------------------------------------------------
    // Developer → Skills
    // --------------------------------------------------

    const developerSkills = [
      [
        "dev-sarah",
        [
          "skill-react",
          "skill-typescript",
          "skill-nextjs",
          "skill-graphql",
          "skill-tailwind",
          "skill-jest",
        ],
      ],
      [
        "dev-rahul",
        [
          "skill-react",
          "skill-typescript",
          "skill-nodejs",
          "skill-nextjs",
          "skill-postgresql",
          "skill-docker",
        ],
      ],
      [
        "dev-priya",
        [
          "skill-react",
          "skill-typescript",
          "skill-javascript",
          "skill-nextjs",
          "skill-tailwind",
          "skill-jest",
        ],
      ],
      [
        "dev-alex",
        [
          "skill-nodejs",
          "skill-python",
          "skill-postgresql",
          "skill-redis",
          "skill-docker",
        ],
      ],
      [
        "dev-david",
        ["skill-docker", "skill-aws", "skill-kubernetes", "skill-python"],
      ],
      [
        "dev-emma",
        [
          "skill-react",
          "skill-typescript",
          "skill-nodejs",
          "skill-graphql",
          "skill-aws",
        ],
      ],
      [
        "dev-daniel",
        [
          "skill-react",
          "skill-nodejs",
          "skill-typescript",
          "skill-postgresql",
          "skill-docker",
        ],
      ],
      [
        "dev-sofia",
        [
          "skill-react",
          "skill-typescript",
          "skill-nextjs",
          "skill-tailwind",
          "skill-jest",
        ],
      ],
      [
        "dev-james",
        [
          "skill-python",
          "skill-golang",
          "skill-postgresql",
          "skill-redis",
          "skill-docker",
        ],
      ],
      [
        "dev-aisha",
        [
          "skill-react",
          "skill-typescript",
          "skill-nextjs",
          "skill-graphql",
          "skill-tailwind",
        ],
      ],
    ];

    await session.run(
      `
      UNWIND $developerSkills AS item
      MATCH (d:Developer {id: item[0]})
      UNWIND item[1] AS skillId
      MATCH (s:Skill {id: skillId})
      MERGE (d)-[:HAS_SKILL]->(s)
      `,
      { developerSkills },
    );

    console.log("✓ Developer-skill relationships created");

    // --------------------------------------------------
    // Developer → Projects
    // --------------------------------------------------

    const developerProjects = [
      ["dev-sarah", ["project-analytics", "project-commerce"]],
      ["dev-rahul", ["project-analytics", "project-developer"]],
      ["dev-priya", ["project-commerce", "project-portal"]],
      ["dev-alex", ["project-payments", "project-developer"]],
      ["dev-david", ["project-developer", "project-payments"]],
      ["dev-emma", ["project-portal", "project-ai"]],
      ["dev-daniel", ["project-analytics", "project-banking"]],
      ["dev-sofia", ["project-commerce", "project-healthcare"]],
      ["dev-james", ["project-payments", "project-ai"]],
      ["dev-aisha", ["project-portal", "project-healthcare"]],
    ];

    await session.run(
      `
      UNWIND $developerProjects AS item
      MATCH (d:Developer {id: item[0]})
      UNWIND item[1] AS projectId
      MATCH (p:Project {id: projectId})
      MERGE (d)-[:WORKED_ON]->(p)
      `,
      { developerProjects },
    );

    console.log("✓ Developer-project relationships created");

    // --------------------------------------------------
    // Developer → Companies
    // --------------------------------------------------

    const developerCompanies = [
      ["dev-sarah", "company-acme"],
      ["dev-rahul", "company-nova"],
      ["dev-priya", "company-acme"],
      ["dev-alex", "company-vertex"],
      ["dev-david", "company-cloudworks"],
      ["dev-emma", "company-nova"],
      ["dev-daniel", "company-vertex"],
      ["dev-sofia", "company-bright"],
      ["dev-james", "company-vertex"],
      ["dev-aisha", "company-bright"],
    ];

    await session.run(
      `
      UNWIND $developerCompanies AS item
      MATCH (d:Developer {id: item[0]})
      MATCH (c:Company {id: item[1]})
      MERGE (d)-[:WORKED_AT]->(c)
      `,
      { developerCompanies },
    );

    console.log("✓ Developer-company relationships created");

    // --------------------------------------------------
    // Project → Skills
    // --------------------------------------------------

    const projectSkills = [
      [
        "project-analytics",
        [
          "skill-react",
          "skill-typescript",
          "skill-graphql",
          "skill-postgresql",
        ],
      ],
      [
        "project-commerce",
        ["skill-react", "skill-nextjs", "skill-typescript", "skill-tailwind"],
      ],
      [
        "project-portal",
        ["skill-react", "skill-nextjs", "skill-nodejs", "skill-postgresql"],
      ],
      [
        "project-developer",
        ["skill-nodejs", "skill-typescript", "skill-docker", "skill-aws"],
      ],
      [
        "project-payments",
        ["skill-python", "skill-postgresql", "skill-redis", "skill-docker"],
      ],
      [
        "project-banking",
        ["skill-react", "skill-nodejs", "skill-postgresql", "skill-aws"],
      ],
      [
        "project-healthcare",
        ["skill-react", "skill-python", "skill-postgresql"],
      ],
      [
        "project-ai",
        ["skill-python", "skill-nodejs", "skill-aws", "skill-docker"],
      ],
    ];

    await session.run(
      `
      UNWIND $projectSkills AS item
      MATCH (p:Project {id: item[0]})
      UNWIND item[1] AS skillId
      MATCH (s:Skill {id: skillId})
      MERGE (p)-[:USES]->(s)
      `,
      { projectSkills },
    );

    console.log("✓ Project-skill relationships created");

    console.log("🎉 DevGraph seed completed successfully!");
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exitCode = 1;
  } finally {
    await session.close();
    await driver.close();
  }
}

seed();
