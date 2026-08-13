import DeveloperGraph from "@/components/DeveloperGraph";
import Link from "next/link";

type Skill = {
  id: string;
  name: string;
  category?: string;
};

type Project = {
  id: string;
  name: string;
  description?: string;
  year?: number;
};

type Company = {
  id: string;
  name: string;
  industry?: string;
};

type Developer = {
  id: string;
  name: string;
  role: string;
  location: string;
  experience: number;
  skills: Skill[];
  projects: Project[];
  companies: Company[];
};

type RelatedDeveloper = {
  id: string;
  name: string;
  role: string;
  location: string;
  experience: number;
};

type GraphNode = {
  labels: string[];
  id: string;
  name: string;
  role?: string;
};

type GraphData = {
  developer: {
    id: string;
    name: string;
  };

  connected: GraphNode[];
};

type DeveloperResponse = {
  developer: Developer;

  sharedSkills: {
    developer: RelatedDeveloper;
    sharedSkills: string[];
  }[];

  sharedProjects: {
    developer: RelatedDeveloper;
    sharedProjects: string[];
  }[];

  recommendations: {
    developer: RelatedDeveloper;
    relevantSkills: string[];
    relatedProjects: number;
  }[];

  graph: GraphData;
};

type DeveloperPageProps = {
  params: Promise<{
    id: string;
  }>;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

async function getDeveloper(id: string): Promise<DeveloperResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const response = await fetch(`${baseUrl}/api/developers/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch developer");
  }

  return response.json();
}

export default async function DeveloperPage({ params }: DeveloperPageProps) {
  const { id } = await params;

  const data = await getDeveloper(id);

  const { developer } = data;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}

      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <Link
            href="/"
            className="text-sm text-zinc-500 transition hover:text-zinc-200"
          >
            ← Back to developers
          </Link>
        </div>
      </header>

      {/* Profile */}

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-zinc-800 text-xl font-medium text-zinc-300">
            {getInitials(developer.name)}
          </div>

          <div>
            <p className="text-sm text-zinc-500">Developer</p>

            <h1 className="mt-1 text-4xl font-semibold tracking-tight">
              {developer.name}
            </h1>

            <p className="mt-2 text-lg text-zinc-400">{developer.role}</p>

            <p className="mt-2 text-sm text-zinc-600">
              {developer.location} · {developer.experience} years experience
            </p>
          </div>
        </div>

        {/* Skills */}

        <div className="mt-12">
          <h2 className="text-lg font-medium">Skills</h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {developer.skills.map((skill) => (
              <Link
                key={skill.id}
                href={`/skills/${skill.id}`}
                className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
              >
                {skill.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Projects */}

        <div className="mt-12">
          <h2 className="text-lg font-medium">Projects</h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {developer.projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-medium">{project.name}</h3>

                  {project.year && (
                    <span className="text-xs text-zinc-600">
                      {project.year}
                    </span>
                  )}
                </div>

                {project.description && (
                  <p className="mt-3 text-sm leading-6 text-zinc-500">
                    {project.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Companies */}

        <div className="mt-12">
          <h2 className="text-lg font-medium">Experience</h2>

          <div className="mt-4 space-y-3">
            {developer.companies.map((company) => (
              <div
                key={company.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-5 py-4"
              >
                <p className="font-medium">{company.name}</p>

                {company.industry && (
                  <p className="mt-1 text-sm text-zinc-500">
                    {company.industry}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Shared skills */}

        <div className="mt-16 border-t border-zinc-800 pt-12">
          <p className="text-sm text-zinc-500">Graph connections</p>

          <h2 className="mt-2 text-2xl font-semibold">
            Developers with shared skills
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {data.sharedSkills.map((item) => (
              <Link
                key={item.developer.id}
                href={`/developers/${item.developer.id}`}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 hover:border-zinc-600 hover:bg-zinc-800 hover:text-white p-5"
              >
                <h3 className="font-medium">{item.developer.name}</h3>

                <p className="mt-1 text-sm text-zinc-500">
                  {item.developer.role}
                </p>

                <div className="mt-4">
                  <p className="text-xs uppercase tracking-wide text-zinc-600">
                    Shared skills
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.sharedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-zinc-800 px-2 py-1 text-xs text-zinc-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recommendations */}

        <div className="mt-16">
          <p className="text-sm text-zinc-500">Graph-based recommendations</p>

          <h2 className="mt-2 text-2xl font-semibold">
            People you may want to connect with
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
            Developers connected through skills used in projects you have worked
            on.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {data.recommendations.map((item) => (
              <div
                key={item.developer.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{item.developer.name}</h3>

                    <p className="mt-1 text-sm text-zinc-500">
                      {item.developer.role}
                    </p>
                  </div>

                  <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs text-zinc-400">
                    {item.relatedProjects}{" "}
                    {item.relatedProjects === 1 ? "project" : "projects"}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs uppercase tracking-wide text-zinc-600">
                    Relevant skills
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.relevantSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-zinc-800 px-2 py-1 text-xs text-zinc-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <section className="mt-16">
                  <div>
                    <p className="text-sm text-zinc-500">Graph visualization</p>

                    <h2 className="mt-2 text-2xl font-semibold">
                      {developer.name}&apos;s network
                    </h2>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
                      Explore the skills and projects connected to this
                      developer.
                    </p>
                  </div>

                  <div className="mt-6">
                    <DeveloperGraph
                      developer={data.graph.developer}
                      connected={data.graph.connected}
                    />
                  </div>
                </section>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
