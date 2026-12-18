"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const BackgroundWave = dynamic(() => import("./BackgroundWave"), {
  ssr: false,
});

export default function BackgroundWaveWrapper() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setMounted(true), {
        timeout: 2000,
      });
      return () => window.cancelIdleCallback(id);
    }

    const timer = globalThis.setTimeout(() => setMounted(true), 1200);
    return () => globalThis.clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return <BackgroundWave />;
}
