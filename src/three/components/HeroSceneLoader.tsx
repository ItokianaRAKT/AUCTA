"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";

const HeroScene = dynamic(() => import("@/three/scenes/HeroScene"), {
  ssr: false,
});

export default function HeroSceneLoader(
  props: ComponentProps<typeof HeroScene>,
) {
  return <HeroScene {...props} />;
}
