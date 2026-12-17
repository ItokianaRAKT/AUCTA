"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, type RefObject } from "react";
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
      </Canvas>
    </div>
  );
}
