import Link from "next/link";

type Developer = {
  id: string;
  name: string;
  role: string;
  location?: string;
};

type Project = {
  id: string;
  name: string;
  description?: string;
  year?: number;
};

type Skill = {
  id: string;
  name: string;
  category?: string;
  developers: Developer[];
  projects: Project[];
};

type SkillResponse = {
  skill: Skill;
};

type SkillPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function getSkill(id: string): Promise<SkillResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const response = await fetch(`${baseUrl}/api/skills/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch skill");
  }

  return response.json();
}

export default async function SkillPage({ params }: SkillPageProps) {
  const { id } = await params;

  const data = await getSkill(id);
  const { skill } = data;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <Link
            href="/"
            className="text-sm text-zinc-500 transition hover:text-zinc-200"
          >
            ← Back to explore
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-14">
        {/* Header */}

        <div>
          <p className="text-sm uppercase tracking-wide text-zinc-600">Skill</p>

          <h1 className="mt-2 text-5xl font-semibold tracking-tight">
            {skill.name}
          </h1>

          {skill.category && (
            <p className="mt-3 text-zinc-500">{skill.category}</p>
          )}
        </div>

        {/* Developers */}

        <section className="mt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-zinc-500">Connected developers</p>

              <h2 className="mt-1 text-2xl font-semibold">
                Developers using {skill.name}
              </h2>
            </div>

            <span className="text-sm text-zinc-600">
              {skill.developers.length} developers
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skill.developers.map((developer) => (
              <Link
                key={developer.id}
                href={`/developers/${developer.id}`}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-zinc-600 hover:bg-zinc-900"
              >
                <h3 className="font-medium">{developer.name}</h3>

                <p className="mt-1 text-sm text-zinc-500">{developer.role}</p>

                {developer.location && (
                  <p className="mt-2 text-xs text-zinc-600">
                    {developer.location}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Projects */}

        <section className="mt-16">
          <div>
            <p className="text-sm text-zinc-500">Connected projects</p>

            <h2 className="mt-1 text-2xl font-semibold">
              Projects using {skill.name}
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {skill.projects.map((project) => (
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
        </section>
      </section>
    </main>
  );
}
