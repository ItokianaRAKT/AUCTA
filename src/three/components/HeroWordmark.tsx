"use client";

import { Text } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type { RefObject } from "react";
import { Color, type Mesh, type Vector3 } from "three";
import { HERO_FONT_URL } from "@/three/constants";
import {
  getHeroLayout,
  WORDMARK_DEPTH,
  type HeroBand,
} from "@/three/utils/heroLayout";

const C_INDEX = 2;
// How close the camera stops in front of the letter; must exceed the camera's near plane.
const STOP_DISTANCE = 0.06;

// Fake extrusion: darker copies stacked behind the face give the word depth,
// shifted down a touch so it reads as a block lit from above.
const DEPTH_LAYERS = 14;
const LAYER_SPACING = 0.025;
const LAYER_DROP = 0.004;
const SIDE_FRONT = new Color("#c9d4ea");
const SIDE_BACK = new Color("#22315a");

type TroikaText = Mesh & {
  textRenderInfo?: { glyphBounds: Float32Array };
};

type HeroWordmarkProps = {
  band: HeroBand;
  // Receives a point inside the white bottom stroke of the "C".
  focus: RefObject<Vector3>;
};

export default function HeroWordmark({ band, focus }: HeroWordmarkProps) {
  const aspect = useThree((state) => state.viewport.aspect);
  const { fontSize, wordY: y } = getHeroLayout(aspect, band);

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

  const shared = {
    font: HERO_FONT_URL,
    fontSize,
    letterSpacing: -0.02,
    anchorX: "center",
    anchorY: "middle",
  } as const;

  return (
    <>
      <Text
        {...shared}
        onSync={onSync}
        position={[0, y, WORDMARK_DEPTH]}
        color="#ffffff"
      >
        AUCTA
      </Text>
      {Array.from({ length: DEPTH_LAYERS }, (_, index) => {
        const layer = index + 1;
        return (
          <Text
            key={layer}
            {...shared}
            position={[
              0,
              y - layer * LAYER_DROP,
              WORDMARK_DEPTH - layer * LAYER_SPACING,
            ]}
            color={SIDE_FRONT.clone().lerp(SIDE_BACK, layer / DEPTH_LAYERS)}
          >
            AUCTA
          </Text>
        );
      })}
    </>
  );
}
