"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/three/scenes/HeroScene"), {
  ssr: false,
});

export default function HeroSceneLoader() {
  return <HeroScene />;
}
