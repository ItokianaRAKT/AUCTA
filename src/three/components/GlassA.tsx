"use client";

import { MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, MathUtils, type Group } from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { HERO_BACKGROUND } from "@/three/constants";
import { createAGeometry } from "@/three/utils/createAGeometry";

const DEPTH = -5;
// Hover: a light, laggy lean towards the cursor, like a gust of wind.
const HOVER_TILT = { x: 0.12, y: 0.2 };
const HOVER_DAMPING = 2.5;
// Drag: direct control, still clamped so the letter never turns away.
const DRAG_LIMIT = { x: 0.45, y: 0.9 };
const DRAG_SENSITIVITY = 0.006;
const DRAG_DAMPING = 12;

export default function GlassA() {
  const groupRef = useRef<Group>(null);
  const isDragging = useRef(false);
  const dragRotation = useRef({ x: 0, y: 0 });
  const lastPointer = useRef({ x: 0, y: 0 });

  const geometry = useMemo(() => createAGeometry(), []);
  const background = useMemo(() => new Color(HERO_BACKGROUND), []);
  const reducedMotion = usePrefersReducedMotion();

  const viewport = useThree((state) => state.viewport);
  const camera = useThree((state) => state.camera);
  const { width, height } = viewport.getCurrentViewport(camera, [0, 0, DEPTH]);
  // Portrait screens: lift the letter above the stacked hero copy.
  const offsetY = viewport.aspect < 1 ? height * 0.12 : 0;
  const scale = Math.min(1, (width * 0.6) / 1.9);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (!isDragging.current) return;
      const drag = dragRotation.current;
      drag.y = MathUtils.clamp(
        drag.y + (event.clientX - lastPointer.current.x) * DRAG_SENSITIVITY,
        -DRAG_LIMIT.y,
        DRAG_LIMIT.y,
      );
      drag.x = MathUtils.clamp(
        drag.x + (event.clientY - lastPointer.current.y) * DRAG_SENSITIVITY,
        -DRAG_LIMIT.x,
        DRAG_LIMIT.x,
      );
      lastPointer.current = { x: event.clientX, y: event.clientY };
    };
    const onRelease = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      document.body.style.cursor = "";
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onRelease);
    window.addEventListener("pointercancel", onRelease);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      document.body.style.cursor = "";
    };
  }, []);

  const onPointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    const group = groupRef.current;
    if (!group) return;
    isDragging.current = true;
    // Start from the current pose so grabbing never makes the letter jump.
    dragRotation.current = { x: group.rotation.x, y: group.rotation.y };
    lastPointer.current = { x: event.clientX, y: event.clientY };
    document.body.style.cursor = "grabbing";
  };

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    let target = { x: 0, y: 0 };
    if (isDragging.current) target = dragRotation.current;
    else if (!reducedMotion)
      target = {
        x: -state.pointer.y * HOVER_TILT.x,
        y: state.pointer.x * HOVER_TILT.y,
      };

    const damping = isDragging.current ? DRAG_DAMPING : HOVER_DAMPING;
    group.rotation.x = MathUtils.damp(
      group.rotation.x,
      target.x,
      damping,
      delta,
    );
    group.rotation.y = MathUtils.damp(
      group.rotation.y,
      target.y,
      damping,
      delta,
    );
  });

  return (
    <group ref={groupRef} position={[0, offsetY, DEPTH]} scale={scale}>
      <mesh
        geometry={geometry}
        onPointerDown={onPointerDown}
        onPointerOver={() => {
          if (!isDragging.current) document.body.style.cursor = "grab";
        }}
        onPointerOut={() => {
          if (!isDragging.current) document.body.style.cursor = "";
        }}
      >
        <MeshTransmissionMaterial
          background={background}
          samples={6}
          resolution={512}
          backside
          backsideThickness={0.3}
          thickness={0.8}
          roughness={0.1}
          envMapIntensity={1.6}
          ior={1.45}
          chromaticAberration={0.08}
          anisotropy={0.1}
          distortion={0}
          color="#f2f6ff"
        />
      </mesh>
    </group>
  );
}
