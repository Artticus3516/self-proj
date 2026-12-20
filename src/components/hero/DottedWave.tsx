"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const SPACING = 0.45;

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPointSize;

  void main() {
    vec3 pos = position;
    float waveX = sin(pos.x * 0.4 + uTime * 0.8) * 0.5;
    float waveZ = cos(pos.z * 0.3 + uTime * 0.5) * 0.5;
    float waveCombined = sin(pos.x * 0.2 + pos.z * 0.2 + uTime) * 1.2;
    pos.y = waveX + waveZ + waveCombined;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uPointSize * (1.0 / -mvPosition.z);
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    gl_FragColor = vec4(uColor, uOpacity);
  }
`;

export function DottedWave({ isLight }: { isLight?: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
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

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointSize: { value: 48.0 },
      uColor: { value: new THREE.Color(isLight ? "#000000" : "#ffffff") },
      uOpacity: { value: isLight ? 0.55 : 0.65 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uColor.value.set(
      isLight ? "#000000" : "#ffffff"
    );
    materialRef.current.uniforms.uOpacity.value = isLight ? 0.55 : 0.65;
  }, [isLight]);

  useFrame((state) => {
    if (reducedMotionRef.current || document.hidden || !materialRef.current) {
      return;
    }

    materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <points>
      <bufferGeometry key={gridSize}>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}
