"use client";

import { Text } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { HERO_FONT_URL } from "@/three/constants";

const RADIUS = 12;
const WORDS_PER_ROW = 14;
const ROW_SPACING = 2;
// Radians per second; each row gets its own pace so they drift out of step.
const ROW_SPEEDS = [0.018, 0.011, 0.024, 0.014, 0.021, 0.009, 0.016];
const ANGLE_STEP = (Math.PI * 2) / WORDS_PER_ROW;

function OrbitRow({
  y,
  speed,
  offset,
}: {
  y: number;
  speed: number;
  offset: number;
}) {
  const rowRef = useRef<Group>(null);
  // Narrow screens: smaller, fainter words so they don't crowd the copy.
  const narrow = useThree((state) => state.viewport.aspect < 1);
  const reducedMotion = usePrefersReducedMotion();

  useFrame((_, delta) => {
    // Decreasing the angle moves the words to the right from the camera's view.
    if (rowRef.current && !reducedMotion)
      rowRef.current.rotation.y -= speed * delta;
  });

  return (
    <group ref={rowRef} position={[0, y, 0]} rotation={[0, offset, 0]}>
      {Array.from({ length: WORDS_PER_ROW }, (_, index) => {
        const angle = index * ANGLE_STEP;
        return (
          <Text
            key={index}
            font={HERO_FONT_URL}
            fontSize={narrow ? 0.65 : 0.9}
            position={[Math.sin(angle) * RADIUS, 0, -Math.cos(angle) * RADIUS]}
            rotation={[0, -angle, 0]}
            fillOpacity={0}
            strokeWidth="2%"
            strokeColor="#7f93bb"
            strokeOpacity={narrow ? 0.3 : 0.45}
            anchorX="center"
            anchorY="middle"
          >
            AUCTA
          </Text>
        );
      })}
    </group>
  );
}

export default function OrbitingWords() {
  const middle = (ROW_SPEEDS.length - 1) / 2;

  return (
    <>
      {ROW_SPEEDS.map((speed, row) => (
        <OrbitRow
          key={row}
          y={(row - middle) * ROW_SPACING}
          speed={speed}
          offset={row * ANGLE_STEP * 0.5}
        />
      ))}
    </>
  );
}
