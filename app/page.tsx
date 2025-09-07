export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome to Monastery360</h1>
      <p className="text-sm text-black/70 dark:text-white/70 max-w-2xl">
        A simple MVP showcasing monasteries and their upcoming events, with a
        placeholder for future 360° virtual tours. Browse monasteries, view
        details, and explore upcoming events. This demo uses Next.js API routes
        reading from local JSON files.
      </p>
      <div className="flex gap-3">
        <a className="px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black" href="/monasteries">Explore Monasteries</a>
        <a className="px-4 py-2 rounded border" href="/events">See Events</a>
      </div>
    </div>
  );
}
