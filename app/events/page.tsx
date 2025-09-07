"use client";
import { useEffect, useState } from "react";

type EventItem = {
  id: string;
  monasteryId: string;
  name: string;
  date: string;
  description: string;
};

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/events");
        if (!res.ok) throw new Error("Failed to load events");
        const data = await res.json();
        setEvents(data);
      } catch (e: any) {
        setError(e.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Upcoming Events</h1>
      {loading && <p className="text-sm">Loading...</p>}
      {error && <p className="text-sm text-red-600">Error: {error}</p>}
      {!loading && !error && (
        <ul className="space-y-3">
          {events.map((ev) => (
            <li key={ev.id} className="border rounded p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-medium">{ev.name}</h2>
                  <p className="text-xs text-black/60 dark:text-white/60">{new Date(ev.date).toDateString()}</p>
                </div>
                <a className="text-sm underline" href={`/monasteries/${ev.monasteryId}`}>
                  View Monastery
                </a>
              </div>
              <p className="mt-2 text-sm">{ev.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


