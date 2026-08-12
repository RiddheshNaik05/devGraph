"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type SearchResult = {
  type: "developer" | "skill" | "project";
  id: string;
  name: string;
  description?: string;
};

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return;
    }

    setLoading(true);
    setError(false);

    const timeout = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(trimmedQuery)}`,
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data: SearchResult[] = await response.json();

        setResults(data);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
        setError(true);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
    }
  }, [query]);

  return (
    <div className="relative w-full max-w-2xl">
      <div className="flex items-center rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 transition focus-within:border-zinc-500">
        <span className="mr-3 text-lg text-zinc-500">⌕</span>

        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          type="text"
          placeholder="Search developers, skills or projects..."
          className="w-full bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-600"
        />

        {loading && (
          <span className="ml-3 text-xs text-zinc-600">Searching...</span>
        )}
      </div>

      {query.trim() && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl">
          {loading ? (
            <div className="px-4 py-5 text-sm text-zinc-500">
              Searching the developer graph...
            </div>
          ) : error ? (
            <div className="px-4 py-5 text-sm text-zinc-500">
              Unable to connect to the developer graph.
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-5 text-sm text-zinc-500">
              No results found.
            </div>
          ) : (
            <div className="py-2">
              {results.map((result) => {
                const href =
                  result.type === "developer"
                    ? `/developers/${result.id}`
                    : result.type === "skill"
                      ? `/skills/${result.id}`
                      : `/projects/${result.id}`;
                return (
                  <Link
                    key={`${result.type}-${result.id}`}
                    href={href}
                    className="flex items-center gap-4 px-4 py-3 transition hover:bg-zinc-800"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-xs font-medium uppercase text-zinc-400">
                      {result.type === "developer"
                        ? "D"
                        : result.type === "skill"
                          ? "S"
                          : "P"}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-zinc-200">
                        {result.name}
                      </p>

                      <p className="mt-0.5 text-xs capitalize text-zinc-600">
                        {result.type}
                        {result.description ? ` · ${result.description}` : ""}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
