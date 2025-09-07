"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";

type Viewer360Props = {
  imageUrl: string;
  initialYaw?: number; // degrees
  initialPitch?: number; // degrees
  initialFov?: number; // degrees
  className?: string;
  height?: number; // px
};

declare global {
  interface Window {
    pannellum?: any;
  }
}

export default function Viewer360({
  imageUrl,
  initialYaw = 0,
  initialPitch = 0,
  initialFov = 70,
  className,
  height = 320,
}: Viewer360Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [cssLoaded, setCssLoaded] = useState(false);
  const [jsLoaded, setJsLoaded] = useState(false);

  // Inject Pannellum CSS once
  useEffect(() => {
    const id = "pannellum-css";
    if (document.getElementById(id)) {
      setCssLoaded(true);
      return;
    }
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/pannellum@2.5.6/build/pannellum.css";
    link.onload = () => setCssLoaded(true);
    link.onerror = () => setCssLoaded(true); // proceed even if it fails
    document.head.appendChild(link);
  }, []);

  // Initialize viewer when assets are ready
  useEffect(() => {
    if (!containerRef.current) return;
    if (!jsLoaded) return;
    if (!window.pannellum) return;

    // Clear previous instance content if re-initializing
    containerRef.current.innerHTML = "";

    try {
      // Normalize and encode image URL to handle spaces/special characters and missing leading slash
      const normalized = imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`;
      const panoramaSrc = encodeURI(normalized);
      window.pannellum.viewer(containerRef.current, {
        type: "equirectangular",
        panorama: panoramaSrc,
        autoLoad: true,
        yaw: initialYaw,
        pitch: initialPitch,
        hfov: initialFov,
        compass: false,
        showZoomCtrl: true,
        showFullscreenCtrl: true,
      });
    } catch {
      // ignore init errors in MVP
    }
  }, [imageUrl, initialYaw, initialPitch, initialFov, jsLoaded]);

  return (
    <div className={className}>
      <div
        ref={containerRef}
        style={{ height }}
        className="w-full rounded border overflow-hidden"
      />
      {/* Load Pannellum JS */}
      <Script
        src="https://unpkg.com/pannellum@2.5.6/build/pannellum.js"
        strategy="afterInteractive"
        onLoad={() => setJsLoaded(true)}
      />
    </div>
  );
}


