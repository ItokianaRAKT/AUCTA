"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, type RefObject } from "react";
import { MathUtils, Vector3 } from "three";

type CameraRigProps = {
  // 0 → 1 scroll progress of the hero transition.
  progress: RefObject<number>;
  // Centre of the A's triangle, which the camera flies through.
  gate: RefObject<Vector3>;
  // Point to fly into, in world space; the camera starts at the origin.
  focus: RefObject<Vector3>;
};

const DAMPING = 8;
// The camera first slides to face the A's triangle, then dives through it.
const ALIGNED = 0.4;
// The dive ends here, leaving the rest of the scroll to the fade out.
const ARRIVAL = 0.84;
// Once past the A (this far behind it), it veers towards the focus point.
const VEER_START = 0.2;
const VEER_END = 1.2;

export default function CameraRig({ progress, gate, focus }: CameraRigProps) {
  const goal = useMemo(() => new Vector3(), []);

  useFrame(({ camera }, delta) => {
    const p = progress.current;
    // Ease in: a slow approach, then a rush into the letter.
    const dive = Math.min(p / ARRIVAL, 1) ** 2.2;
    camera.position.z = MathUtils.damp(
      camera.position.z,
      focus.current.z * dive,
      DAMPING,
      delta,
    );

    // Veer by where the camera really is, so it never turns before clearing the glass.
    const behindGate = gate.current.z - camera.position.z;
    const veer = MathUtils.smoothstep(behindGate, VEER_START, VEER_END);
    const slide = MathUtils.smoothstep(p, 0, ALIGNED);
    goal.lerpVectors(gate.current, focus.current, veer).multiplyScalar(slide);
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
  });

  return null;
}
