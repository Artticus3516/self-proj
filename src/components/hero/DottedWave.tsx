"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const SPACING = 0.45;

export function DottedWave({ isLight }: { isLight?: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const [gridSize, setGridSize] = useState(40);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mediaQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };

    const handleResize = () => {
      const size = window.innerWidth >= 768 ? 72 : 40;
      setGridSize(size);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    mediaQuery.addEventListener("change", handleMotionChange);
    return () => {
      window.removeEventListener("resize", handleResize);
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  const positions = useMemo(() => {
    const pos = new Float32Array(gridSize * gridSize * 3);

    let i = 0;
    for (let x = 0; x < gridSize; x++) {
      for (let z = 0; z < gridSize; z++) {
        const px = (x - gridSize / 2) * SPACING;
        const pz = (z - gridSize / 2) * SPACING;

        pos[i * 3] = px;
        pos[i * 3 + 1] = 0;
        pos[i * 3 + 2] = pz;
        i++;
      }
    }
    return pos;
  }, [gridSize]);

  useFrame((state) => {
    if (reducedMotionRef.current) return;

    const time = state.clock.getElapsedTime();
    const currentPositions = pointsRef.current?.geometry.attributes.position
      .array as Float32Array | undefined;

    if (!currentPositions || currentPositions.length !== gridSize * gridSize * 3)
      return;

    let i = 0;
    for (let x = 0; x < gridSize; x++) {
      for (let z = 0; z < gridSize; z++) {
        const px = (x - gridSize / 2) * SPACING;
        const pz = (z - gridSize / 2) * SPACING;

        const waveX = Math.sin(px * 0.4 + time * 0.8) * 0.5;
        const waveZ = Math.cos(pz * 0.3 + time * 0.5) * 0.5;
        const waveCombined = Math.sin(px * 0.2 + pz * 0.2 + time) * 1.2;

        currentPositions[i * 3 + 1] = waveX + waveZ + waveCombined;
        i++;
      }
    }

    pointsRef.current!.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry key={gridSize}>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        key={isLight ? "light-mat" : "dark-mat"}
        size={0.06}
        color={isLight ? "#000000" : "#ffffff"}
        transparent
        opacity={isLight ? 0.55 : 0.65}
        sizeAttenuation={true}
      />
    </points>
  );
}
