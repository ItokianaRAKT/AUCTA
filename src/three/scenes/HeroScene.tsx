"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, type RefObject } from "react";
import GlassA from "@/three/components/GlassA";
import HeroWordmark from "@/three/components/HeroWordmark";
import OrbitingWords from "@/three/components/OrbitingWords";

type HeroSceneProps = {
  eventSource: RefObject<HTMLElement | null>;
};

export default function HeroScene({ eventSource }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // Stop rendering while the hero is scrolled out of view.
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsVisible(entry.isIntersecting),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} aria-hidden="true" className="absolute inset-0">
      <Canvas
        flat
        dpr={[1, 2]}
        camera={{ position: [0, 0, 0], fov: 45 }}
        frameloop={isVisible ? "always" : "never"}
        eventSource={eventSource}
        eventPrefix="client"
      >
        <OrbitingWords />
        <HeroWordmark />
        <GlassA />
        {/* Light panels reflected on the glass edges; no HDR file to download. */}
        <Environment resolution={256}>
          <Lightformer intensity={4} position={[0, 5, -5]} scale={[10, 2, 1]} />
          <Lightformer
            intensity={3}
            position={[-6, 0, -3]}
            rotation-y={Math.PI / 2}
            scale={[8, 3, 1]}
          />
          <Lightformer
            intensity={3}
            position={[6, 0, -3]}
            rotation-y={-Math.PI / 2}
            scale={[8, 3, 1]}
          />
          <Lightformer
            intensity={0.8}
            color="#4c6fd6"
            position={[0, -4, -4]}
            scale={[10, 2, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}
