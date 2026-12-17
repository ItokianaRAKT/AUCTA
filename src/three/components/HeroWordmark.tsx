"use client";

import { Text } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { HERO_FONT_URL } from "@/three/constants";

const DEPTH = -7;
// "AUCTA" in Geist 800 is about 3.3 em wide.
const WORD_WIDTH_EM = 3.3;

export default function HeroWordmark() {
  const viewport = useThree((state) => state.viewport);
  const camera = useThree((state) => state.camera);
  const { width, height } = viewport.getCurrentViewport(camera, [0, 0, DEPTH]);
  // Portrait screens: lift the word above the stacked hero copy.
  const offsetY = viewport.aspect < 1 ? height * 0.12 : 0;
  const fontSize = Math.min((width * 0.8) / WORD_WIDTH_EM, 3);

  return (
    <Text
      font={HERO_FONT_URL}
      fontSize={fontSize}
      letterSpacing={-0.02}
      position={[0, 0.25 + offsetY, DEPTH]}
      color="#ffffff"
      anchorX="center"
      anchorY="middle"
    >
      AUCTA
    </Text>
  );
}
