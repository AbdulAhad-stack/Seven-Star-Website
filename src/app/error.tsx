"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { logError } from "@/lib/logger";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => logError("Page", error), [error]);
  return (
    <main className="grid min-h-screen place-content-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-bold text-primary">This page could not load</h1>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
