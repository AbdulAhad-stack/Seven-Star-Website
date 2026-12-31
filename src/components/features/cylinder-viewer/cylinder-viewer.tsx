"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import cylinder from "@/assets/cylinder.webp";
import { logError } from "@/lib/logger";
import { Button } from "@/components/ui/button";
import type { Part, Viewer } from "./scene";

const info: Record<Part, [string, string]> = {
  valve: ["Valve", "Controls the flow of gas. Keep it closed when the cylinder is not in use."],
  collar: ["Protective collar", "Guards the valve from knocks and gives a grip for carrying."],
  body: ["Body", "Fabricated, welded and pressure tested to hold LPG safely."],
  foot: ["Foot ring", "Keeps the cylinder upright and its base off the ground."],
};

const WIDE = "(min-width: 768px)";
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** Phones never mount the 3D model, so three.js is not downloaded on them. */
export function CylinderViewer() {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => false);
  return wide ? <ViewerPanel /> : null;
}

function ViewerPanel() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const [part, setPart] = useState<Part | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    let dead = false;
    // three.js is downloaded only when the viewer is about to be seen
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      try {
        const { createViewer } = await import("./scene");
        if (!dead) viewer.current = createViewer(el);
      } catch (error) { logError("3D cylinder", error); setFailed(true); }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); viewer.current?.dispose(); };
  }, []);

  return (
    <div className="mt-8 grid gap-6 rounded-2xl md:border md:p-6 lg:grid-cols-[1.3fr_.7fr]">
      <div className="h-[320px] rounded-xl bg-[radial-gradient(ellipse_at_center,#4a3d18_0%,#000_70%)] md:h-[480px]">
        {failed
          ? <Image src={cylinder} alt="Black Sooper Spark LPG cylinder" className="mx-auto h-full w-auto object-contain" />
          : <canvas ref={canvas} aria-label="Rotatable 3D model of an LPG cylinder" className="size-full cursor-grab touch-pan-y" />}
      </div>
      <div className="flex flex-col justify-center gap-4">
        <h3 className="text-2xl font-bold text-primary">{part ? info[part][0] : "Explore our cylinder"}</h3>
        <p className="min-h-12 text-muted-foreground" aria-live="polite">{part ? info[part][1] : "Drag the model to turn it, or pick a part to learn what it does."}</p>
        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(info) as Part[]).map((k) => (
            <Button key={k} variant={part === k ? "default" : "outline"} aria-pressed={part === k}
              onClick={() => { setPart(k); viewer.current?.select(k); }}>
              {info[k][0]}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
