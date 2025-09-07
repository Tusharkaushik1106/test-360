"use client";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type StreetViewProps = {
  lat: number;
  lng: number;
  heading?: number;
  pitch?: number;
  fov?: number;
  height?: number;
};

declare global {
  interface Window {
    google?: any;
  }
}

export default function StreetView({
  lat,
  lng,
  heading = 0,
  pitch = 0,
  fov = 70,
  height = 420,
}: StreetViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const panoramaRef = useRef<any>(null);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    if (!ready || !containerRef.current || !window.google) return;
    const google = window.google;
    const service = new google.maps.StreetViewService();
    const location = new google.maps.LatLng(lat, lng);

    setError(null);
    service.getPanorama({ location, radius: 1500 }, (data: any, status: any) => {
      if (status !== google.maps.StreetViewStatus.OK) {
        setError("No Street View coverage near this location.");
        return;
      }
      if (!panoramaRef.current) {
        panoramaRef.current = new google.maps.StreetViewPanorama(containerRef.current, {
          pano: data.location.pano,
          visible: true,
        });
      }
      try {
        panoramaRef.current.setPano(data.location.pano);
        panoramaRef.current.setPov({ heading, pitch });
        panoramaRef.current.setZoom(Math.max(0, Math.min(5, Math.round((100 - fov) / 15))));
      } catch {}
    });
  }, [ready, lat, lng, heading, pitch, fov]);

  return (
    <div>
      <div ref={containerRef} className="w-full rounded border" style={{ height }} />
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${apiKey}`}
        strategy="afterInteractive"
        onLoad={() => setReady(true)}
      />
    </div>
  );
}


