import SearchBox from "@/components/SearchBox";
import Link from "next/link";

const developers = [
  {
    id: "dev-sarah",
    name: "Sarah Chen",
    role: "Senior Frontend Engineer",
    location: "London",
    skills: ["React", "TypeScript", "Next.js"],
  },
  {
    id: "dev-rahul",
    name: "Rahul Sharma",
    role: "Full Stack Engineer",
    location: "Bengaluru",
    skills: ["React", "Node.js", "TypeScript"],
  },
  {
    id: "dev-priya",
    name: "Priya Patel",
    role: "Frontend Engineer",
    location: "Mumbai",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "dev-alex",
    name: "Alex Morgan",
    role: "Backend Engineer",
    location: "Berlin",
    skills: ["Node.js", "Python", "PostgreSQL"],
  },
  {
    id: "dev-emma",
    name: "Emma Thompson",
    role: "Product Engineer",
    location: "London",
    skills: ["React", "GraphQL", "Node.js"],
  },
  {
    id: "dev-daniel",
    name: "Daniel Kim",
    role: "Full Stack Engineer",
    location: "Seoul",
    skills: ["React", "Node.js", "PostgreSQL"],
  },
];

const popularSkills = [
  { name: "React", id: "skill-react" },
  { name: "TypeScript", id: "skill-typescript" },
  { name: "Next.js", id: "skill-nextjs" },
  { name: "Node.js", id: "skill-nodejs" },
  { name: "Python", id: "skill-python" },
  { name: "GraphQL", id: "skill-graphql" },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}

      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            Dev<span className="text-zinc-500">Graph</span>
          </Link>

          <span className="text-sm text-zinc-500">Developer Network</span>
        </div>
      </header>

      {/* Hero */}

      <section className="mx-auto max-w-6xl px-6 pb-12 pt-20">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium text-zinc-500">
            EXPLORE THE NETWORK
          </p>

          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
            Discover developers through their{" "}
            <span className="text-zinc-500">connections.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Explore relationships between developers, skills, projects and
            companies.
          </p>
        </div>

        {/* Search */}

        <div className="mt-10">
          <SearchBox />
        </div>
      </section>

      {/* Popular skills */}

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="flex flex-wrap gap-2">
          {popularSkills.map((skill) => (
            <Link
              key={skill.id}
              href={`/skills/${skill.id}`}
              className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
            >
              {skill.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Developers */}

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-zinc-500">Developer network</p>

            <h2 className="mt-1 text-xl font-medium">Explore developers</h2>
          </div>

          <span className="text-sm text-zinc-600">
            {developers.length} developers
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {developers.map((developer) => (
            <Link
              key={developer.id}
              href={`/developers/${developer.id}`}
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-zinc-900"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-800 text-sm font-medium text-zinc-300">
                  {getInitials(developer.name)}
                </div>

                <span className="text-zinc-600 transition group-hover:text-zinc-300">
                  →
                </span>
              </div>

              <div className="mt-5">
                <h3 className="font-medium">{developer.name}</h3>

                <p className="mt-1 text-sm text-zinc-500">{developer.role}</p>

                <p className="mt-2 text-xs text-zinc-600">
                  {developer.location}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {developer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs text-zinc-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
