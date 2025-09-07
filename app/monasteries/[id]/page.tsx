"use client";
import { useEffect, useState } from "react";
import Viewer360 from "@/app/components/Viewer360";
import Video360 from "@/app/components/Video360";
import StreetView from "@/app/components/StreetView";
import { useParams } from "next/navigation";

type Monastery = {
  id: string;
  name: string;
  location: string;
  description: string;
  images?: string[];
  panorama?: string;
  video?: string;
  streetView?: { lat: number; lng: number; heading?: number; pitch?: number };
};

export default function MonasteryDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id as string;
  const [monastery, setMonastery] = useState<Monastery | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [autoPaths, setAutoPaths] = useState<{ video?: string; panorama?: string }>({});

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/monasteries/${id}`);
        if (!res.ok) throw new Error("Failed to load monastery");
        const data = await res.json();
        setMonastery(data);
      } catch (e: any) {
        setError(e.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // Probe default asset paths: /monasteries/<id>/tour.mp4 and /monasteries/<id>/panorama.webp
  useEffect(() => {
    if (!id) return;
    const probe = async () => {
      const results: { video?: string; panorama?: string } = {};
      const tryHead = async (path: string) => {
        try {
          const res = await fetch(path, { method: "HEAD" });
          return res.ok;
        } catch {
          return false;
        }
      };
      const v = `/monasteries/${id}/tour.mp4`;
      if (await tryHead(v)) results.video = v;
      const p = `/monasteries/${id}/panorama.webp`;
      if (await tryHead(p)) results.panorama = p;
      setAutoPaths(results);
    };
    probe();
  }, [id]);

  if (loading) return <p className="text-sm">Loading...</p>;
  if (error) return <p className="text-sm text-red-600">Error: {error}</p>;
  if (!monastery) return <p className="text-sm">Not found.</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{monastery.name}</h1>
      <p className="text-sm text-black/60 dark:text-white/60">{monastery.location}</p>
      <p className="text-sm max-w-2xl">{monastery.description}</p>

      {monastery.video || autoPaths.video ? (
        <div className="mt-6">
          <h2 className="font-medium mb-2">360° Video</h2>
          <Video360 src={monastery.video || autoPaths.video!} />
        </div>
      ) : monastery.panorama || autoPaths.panorama ? (
        <div className="mt-6">
          <h2 className="font-medium mb-2">360° View</h2>
          <Viewer360 imageUrl={monastery.panorama || autoPaths.panorama!} height={420} />
        </div>
      ) : monastery.streetView ? (
        <div className="mt-6">
          <h2 className="font-medium mb-2">Street View</h2>
          <StreetView
            lat={monastery.streetView.lat}
            lng={monastery.streetView.lng}
            heading={monastery.streetView.heading}
            pitch={monastery.streetView.pitch}
          />
        </div>
      ) : (
        <div className="mt-6 rounded border p-4 bg-black/2 dark:bg-white/5">
          <h2 className="font-medium mb-2">Future 360° Virtual Tour</h2>
          <p className="text-sm text-black/70 dark:text-white/70">
            No panorama provided yet. Add a 2:1 equirectangular image to enable the viewer.
          </p>
          <div className="mt-3 h-48 border rounded grid place-items-center text-xs text-black/50 dark:text-white/50">
            360° Viewer Placeholder
          </div>
        </div>
      )}
    </div>
  );
}


