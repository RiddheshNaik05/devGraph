export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6">
        <div className="text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-400">
            DevGraph
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Explore the developer ecosystem
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Discover connections between developers, skills, projects, and
            companies.
          </p>
        </div>
      </div>
    </main>
  );
}
