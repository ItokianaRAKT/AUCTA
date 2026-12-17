"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, type RefObject } from "react";
import { MathUtils, Vector3 } from "three";

type CameraRigProps = {
  // 0 → 1 scroll progress of the hero transition.
  progress: RefObject<number>;
  // Point to fly into, in world space; the camera starts at the origin.
  focus: RefObject<Vector3>;
};

const DAMPING = 8;
// The camera first slides to face the target, then dives straight in, so the
// target stays centred during the dive.
const ALIGNED = 0.4;
// The dive ends here, leaving the rest of the scroll to the fade out.
const ARRIVAL = 0.84;

export default function CameraRig({ progress, focus }: CameraRigProps) {
  const goal = useMemo(() => new Vector3(), []);

  useFrame(({ camera }, delta) => {
    const p = progress.current;
    const slide = MathUtils.smoothstep(p, 0, ALIGNED);
    // Ease in: a slow approach, then a rush into the letter.
    const dive = Math.min(p / ARRIVAL, 1) ** 2.2;
    goal.set(
      focus.current.x * slide,
      focus.current.y * slide,
      focus.current.z * dive,
    );
    camera.position.x = MathUtils.damp(
      camera.position.x,
      goal.x,
      DAMPING,
      delta,
    );
    camera.position.y = MathUtils.damp(
      camera.position.y,
      goal.y,
      DAMPING,
      delta,
    );
    camera.position.z = MathUtils.damp(
      camera.position.z,
      goal.z,
      DAMPING,
      delta,
    );
  });

  return null;
}
