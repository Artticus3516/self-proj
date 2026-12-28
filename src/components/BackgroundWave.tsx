"use client";

import { Component, type ReactNode, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { DottedWave } from "./hero/DottedWave";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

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

  if (!mounted) return null;

  return (
    <WebGLErrorBoundary>
      <div
        className="fixed inset-0 -z-10 pointer-events-none transition-colors duration-700 bg-background"
        aria-hidden="true"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 6, 12], fov: 60 }}
          fallback={null}
        >
          <color attach="background" args={[bgColor]} />
          <ambientLight intensity={0.5} />
          <DottedWave isLight={isLight} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
