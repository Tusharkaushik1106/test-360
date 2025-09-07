"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Monastery = {
  id: string;
  name: string;
  location: string;
  description: string;
};

export default function MonasteriesPage() {
  const [monasteries, setMonasteries] = useState<Monastery[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/monasteries");
        if (!res.ok) throw new Error("Failed to load monasteries");
        const data = await res.json();
        setMonasteries(data);
      } catch (e: any) {
        setError(e.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return monasteries;
    return monasteries.filter((m) => m.name.toLowerCase().includes(q));
  }, [monasteries, query]);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Monasteries</h1>
          <p className="text-sm text-black/60 dark:text-white/60">
            Browse all monasteries. Use the search to filter by name.
          </p>
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name..."
          className="border rounded px-3 py-2 text-sm w-64"
        />
      </div>

      {loading && <p className="text-sm">Loading...</p>}
      {error && (
        <p className="text-sm text-red-600">Error: {error}</p>
      )}

      {!loading && !error && (
        <ul className="grid sm:grid-cols-2 gap-4">
          {filtered.map((m) => (
            <li key={m.id} className="border rounded p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-medium">{m.name}</h2>
                  <p className="text-xs text-black/60 dark:text-white/60">{m.location}</p>
                </div>
                <Link className="text-sm underline" href={`/monasteries/${m.id}`}>
                  View
                </Link>
              </div>
              <p className="mt-2 text-sm line-clamp-3">{m.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


