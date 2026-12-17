"use client";

import { Text } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type { RefObject } from "react";
import type { Mesh, Vector3 } from "three";
import { HERO_FONT_URL } from "@/three/constants";
import { getHeroLayout, WORDMARK_DEPTH } from "@/three/utils/heroLayout";

const C_INDEX = 2;
// How close the camera stops in front of the letter; must exceed the camera's near plane.
const STOP_DISTANCE = 0.06;

type TroikaText = Mesh & {
  textRenderInfo?: { glyphBounds: Float32Array };
};

type HeroWordmarkProps = {
  // Receives a point inside the white bottom stroke of the "C".
  focus: RefObject<Vector3>;
};

export default function HeroWordmark({ focus }: HeroWordmarkProps) {
  const viewport = useThree((state) => state.viewport);
  const camera = useThree((state) => state.camera);
  const { fontSize, wordY: y } = getHeroLayout(viewport, camera);

  const onSync = (text: TroikaText) => {
    const bounds = text.textRenderInfo?.glyphBounds;
    if (!bounds) return;
    const [x0, y0, x1, y1] = bounds.slice(C_INDEX * 4, C_INDEX * 4 + 4);
    // Glyph quads carry an SDF margin of about 6% of their size around the outline.
    const margin = Math.max(x1 - x0, y1 - y0) * 0.062;
    const strokeHalf = fontSize * 0.07;
    focus.current.set(
      (x0 + x1) / 2,
      y + y0 + margin + strokeHalf,
      WORDMARK_DEPTH + STOP_DISTANCE,
    );
  };

  return (
    <Text
      onSync={onSync}
      font={HERO_FONT_URL}
      fontSize={fontSize}
      letterSpacing={-0.02}
      position={[0, y, WORDMARK_DEPTH]}
      color="#ffffff"
      anchorX="center"
      anchorY="middle"
    >
      AUCTA
    </Text>
  );
}
