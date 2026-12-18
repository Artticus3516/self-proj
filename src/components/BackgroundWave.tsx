"use client";

import { Canvas } from "@react-three/fiber";
import { DottedWave } from "./hero/DottedWave";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export default function BackgroundWave() {
  const { resolvedTheme, theme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const activeTheme = resolvedTheme || theme || "dark";
  const isLight = activeTheme === "light";
  const bgColor = isLight ? "#faf9f6" : "#09090b";

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none transition-colors duration-700 bg-background"
      aria-hidden="true"
    >
      {mounted && (
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 6, 12], fov: 60 }}>
          <color attach="background" args={[bgColor]} />
          <ambientLight intensity={0.5} />
          <DottedWave isLight={isLight} />
        </Canvas>
      )}
    </div>
  );
}
