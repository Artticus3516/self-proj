"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const BackgroundWave = dynamic(() => import("./BackgroundWave"), {
  ssr: false,
});

function canCreateWebGLContext(): boolean {
  if (typeof window === "undefined") return false;
  if (!("WebGLRenderingContext" in window)) return false;

  try {
    const canvas = document.createElement("canvas");
    const attrs: WebGLContextAttributes = {
      alpha: true,
      antialias: true,
      powerPreference: "default",
      failIfMajorPerformanceCaveat: false,
    };
    const gl =
      (canvas.getContext("webgl2", attrs) as WebGL2RenderingContext | null) ||
      (canvas.getContext("webgl", attrs) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl", attrs) as WebGLRenderingContext | null);

    if (!gl) return false;
    if (typeof gl.isContextLost === "function" && gl.isContextLost()) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export default function BackgroundWaveWrapper() {
  const [shouldRenderWebGL, setShouldRenderWebGL] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (connection?.saveData) return;

    if (!canCreateWebGLContext()) return;

    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const mount = () => {
      if (cancelled) return;
      cancelled = true;
      if (timerId !== null) clearTimeout(timerId);
      cleanupListeners();
      setShouldRenderWebGL(true);
    };

    const cleanupListeners = () => {
      window.removeEventListener("pointerdown", mount);
      window.removeEventListener("keydown", mount);
      window.removeEventListener("scroll", mount);
    };

    window.addEventListener("pointerdown", mount, { once: true, passive: true });
    window.addEventListener("keydown", mount, { once: true, passive: true });
    window.addEventListener("scroll", mount, { once: true, passive: true });

    // Mount shortly after initial paint/TTI so the 3D wave appears quickly without spiking mobile TBT
    timerId = globalThis.setTimeout(mount, 1300);

    return () => {
      cancelled = true;
      if (timerId !== null) clearTimeout(timerId);
      cleanupListeners();
    };
  }, []);

  return (
    <>
      <div
        className="fixed inset-0 -z-20 pointer-events-none bg-background bg-dotted-fallback transition-colors duration-700"
        aria-hidden="true"
      />
      {shouldRenderWebGL && <BackgroundWave />}
    </>
  );
}
