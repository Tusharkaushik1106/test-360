"use client";
import Script from "next/script";
import { useEffect, useMemo, useRef, useState } from "react";

type Video360Props = {
  src: string; // path to mp4/webm
  className?: string;
  height?: number; // px
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean; // must be true for autoplay on mobile
};

export default function Video360({
  src,
  className,
  height = 420,
  autoplay = true,
  loop = true,
  muted = true,
}: Video360Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoElRef = useRef<HTMLVideoElement | null>(null);
  const sceneRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);
  const [ready, setReady] = useState(false);
  const [needsPlayGesture, setNeedsPlayGesture] = useState(false);
  const [heading, setHeading] = useState(0); // yaw
  const [pitch, setPitch] = useState(0);
  const [fov, setFov] = useState(70);

  // Normalize and URI-encode to support spaces/emojis
  const encodedSrc = useMemo(() => {
    const normalized = src.startsWith("/") ? src : `/${src}`;
    return encodeURI(normalized);
  }, [src]);

  // Force reflow after A-Frame loads to ensure correct sizing
  useEffect(() => {
    if (!ready || !containerRef.current) return;
    const handle = setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 50);
    return () => clearTimeout(handle);
  }, [ready]);

  // Try to autoplay programmatically on the SAME element used by A-Frame
  useEffect(() => {
    const tryPlay = async () => {
      const el = videoElRef.current;
      if (!el) return;
      try {
        await el.play();
        setNeedsPlayGesture(false);
      } catch {
        setNeedsPlayGesture(true);
      }
    };
    tryPlay();
  }, [encodedSrc, ready, autoplay]);

  return (
    <div className={className}>
      <div ref={containerRef} style={{ height }} className="w-full rounded border overflow-hidden">
        {/* A-Frame scene with a videosphere mapping the same video element */}
        {ready && (
          // eslint-disable-next-line @next/next/no-img-element
          <a-scene embedded vr-mode-ui="enabled: false" ref={sceneRef}>
            <a-assets>
              <video
                id="m360-video"
                ref={videoElRef}
                src={encodedSrc}
                autoPlay={autoplay}
                loop={loop}
                muted={muted}
                playsInline
                preload="auto"
                crossOrigin="anonymous"
              ></video>
            </a-assets>
            <a-videosphere src="#m360-video"></a-videosphere>
            <a-entity id="m360-camera" camera={`fov: ${fov}`} look-controls position="0 0 0" ref={cameraRef}></a-entity>
          </a-scene>
        )}
      </div>

      {needsPlayGesture && (
        <button
          onClick={() => {
            const el = videoElRef.current;
            el?.play().catch(() => {});
            setNeedsPlayGesture(false);
          }}
          className="mt-2 px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black text-sm"
        >
          Tap to Play 360 Video
        </button>
      )}

      {/* Simple controls */}
      {ready && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1">
            <span>Heading</span>
            <button className="px-2 py-1 border rounded" onClick={() => {
              const next = heading - 10;
              setHeading(next);
              cameraRef.current?.setAttribute("rotation", { x: pitch, y: next, z: 0 });
            }}>-10</button>
            <button className="px-2 py-1 border rounded" onClick={() => {
              const next = heading + 10;
              setHeading(next);
              cameraRef.current?.setAttribute("rotation", { x: pitch, y: next, z: 0 });
            }}>+10</button>
          </div>
          <div className="flex items-center gap-1">
            <span>Pitch</span>
            <button className="px-2 py-1 border rounded" onClick={() => {
              const next = pitch - 5;
              setPitch(next);
              cameraRef.current?.setAttribute("rotation", { x: next, y: heading, z: 0 });
            }}>-5</button>
            <button className="px-2 py-1 border rounded" onClick={() => {
              const next = pitch + 5;
              setPitch(next);
              cameraRef.current?.setAttribute("rotation", { x: next, y: heading, z: 0 });
            }}>+5</button>
          </div>
          <div className="flex items-center gap-2">
            <span>FOV</span>
            <input
              type="range"
              min={40}
              max={100}
              value={fov}
              onChange={(e) => {
                const v = Number(e.target.value);
                setFov(v);
                cameraRef.current?.setAttribute("camera", "fov", v);
              }}
            />
            <span>{fov}</span>
          </div>
          <button className="px-2 py-1 border rounded" onClick={() => {
            setHeading(0); setPitch(0); setFov(70);
            cameraRef.current?.setAttribute("rotation", { x: 0, y: 0, z: 0 });
            cameraRef.current?.setAttribute("camera", "fov", 70);
          }}>Reset</button>
        </div>
      )}

      {/* Load A-Frame via CDN */}
      <Script
        src="https://aframe.io/releases/1.5.0/aframe.min.js"
        strategy="afterInteractive"
        onLoad={() => setReady(true)}
      />
    </div>
  );
}


