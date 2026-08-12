import Link from "next/link";

type Developer = {
  id: string;
  name: string;
  role: string;
};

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
  developers: Developer[];
  skills: Skill[];
};

type ProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function getProject(id: string): Promise<{ project: Project }> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const response = await fetch(`${baseUrl}/api/projects/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch project");
  }

  return response.json();
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;

  const { project } = await getProject(id);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-200">
            ← Back to explore
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-14">
        <p className="text-sm uppercase tracking-wide text-zinc-600">Project</p>

        <h1 className="mt-2 text-5xl font-semibold tracking-tight">
          {project.name}
        </h1>

        {project.description && (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-500">
            {project.description}
          </p>
        )}

        {project.year && (
          <p className="mt-3 text-sm text-zinc-600">{project.year}</p>
        )}

        {/* Skills */}

        <section className="mt-14">
          <h2 className="text-xl font-semibold">Skills used</h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <Link
                key={skill.id}
                href={`/skills/${skill.id}`}
                className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300 hover:border-zinc-600"
              >
                {skill.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Developers */}

        <section className="mt-14">
          <h2 className="text-xl font-semibold">Developers</h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.developers.map((developer) => (
              <Link
                key={developer.id}
                href={`/developers/${developer.id}`}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 hover:border-zinc-600"
              >
                <h3 className="font-medium">{developer.name}</h3>

                <p className="mt-1 text-sm text-zinc-500">{developer.role}</p>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
