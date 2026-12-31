"use client";
import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { logError } from "@/lib/logger";

/** Poster paints at once; the video only plays while on screen. */
export function HeroFire() {
  const ref = useRef<HTMLVideoElement>(null);
  // fetch the still image first, so the hero is never empty
  preload("/fire-poster.webp", { as: "image", fetchPriority: "high" });
  useEffect(() => {
    const video = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} src="/fire.mp4" poster="/fire-poster.webp" onError={() => logError("Hero fire", "fire.mp4 failed to load")} muted loop playsInline preload="metadata" aria-label="Burning gas flame"
      className="mx-auto h-56 w-auto mix-blend-screen md:h-[500px]" />
  );
}
