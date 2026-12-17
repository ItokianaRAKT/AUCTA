"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Vector3 } from "three";
import CameraRig from "@/three/components/CameraRig";
import GlassA from "@/three/components/GlassA";
import HeroWordmark from "@/three/components/HeroWordmark";
import OrbitingWords from "@/three/components/OrbitingWords";
import { HERO_FOV, type HeroBand } from "@/three/utils/heroLayout";

type HeroSceneProps = {
  eventSource: RefObject<HTMLElement | null>;
  // 0 → 1 progress of the scroll transition into the "C".
  progress: RefObject<number>;
  // Free space for the letters between the navbar and the copy.
  band: HeroBand;
};

export default function HeroScene({
  eventSource,
  progress,
  band,
}: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const focus = useRef(new Vector3(0, 0, -7));
  const gate = useRef(new Vector3(0, 0, -5));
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
        camera={{ position: [0, 0, 0], fov: HERO_FOV, near: 0.01 }}
        frameloop={isVisible ? "always" : "never"}
        eventSource={eventSource}
        eventPrefix="client"
      >
        <CameraRig progress={progress} gate={gate} focus={focus} />
        <OrbitingWords />
        <HeroWordmark band={band} focus={focus} />
        <GlassA band={band} gate={gate} />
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
