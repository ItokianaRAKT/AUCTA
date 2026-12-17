"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type TrailPoint = { x: number; y: number; born: number };

const LIFE_MS = 650;
const SPACING = 14;
const JITTER = 14;
const FOLLOW = 0.3;
const MAX_POINTS = 48;

// A short wake of glowing triangles behind the mouse, drawn on a canvas that
// fills its parent section.
export default function TriangleTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !section || !context || reducedMotion) return;

    const points: TrailPoint[] = [];
    const pointer = { x: 0, y: 0 };
    // Smoothed follower: emitting from it rather than from raw pointer events
    // keeps the trail a fluid curve at any mouse speed.
    const follower = { x: 0, y: 0, active: false };
    let frame = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = section.clientWidth * ratio;
      canvas.height = section.clientHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    // Last emission point before jitter; vertices are laid every SPACING px.
    const emitted = { x: 0, y: 0 };
    const jitter = () => (Math.random() - 0.5) * 2 * JITTER;

    const emitTowards = (x: number, y: number, now: number) => {
      let distance = Math.hypot(x - emitted.x, y - emitted.y);
      while (distance >= SPACING) {
        const t = SPACING / distance;
        emitted.x += (x - emitted.x) * t;
        emitted.y += (y - emitted.y) * t;
        points.push({
          x: emitted.x + jitter(),
          y: emitted.y + jitter(),
          born: now,
        });
        distance -= SPACING;
      }
      if (points.length > MAX_POINTS)
        points.splice(0, points.length - MAX_POINTS);
    };

    const draw = (now: number) => {
      frame = 0;
      if (follower.active) {
        follower.x += (pointer.x - follower.x) * FOLLOW;
        follower.y += (pointer.y - follower.y) * FOLLOW;
        emitTowards(follower.x, follower.y, now);
      }
      while (points.length && now - points[0].born > LIFE_MS) points.shift();

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = "lighter";
      context.lineWidth = 0.75;
      for (let i = 2; i < points.length; i++) {
        const [a, b, c] = [points[i - 2], points[i - 1], points[i]];
        const fade = 1 - (now - a.born) / LIFE_MS;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.lineTo(c.x, c.y);
        context.closePath();
        // Alternate cyan and blue faces, like the plexus reference.
        const tint = i % 2 ? "56, 189, 248" : "96, 165, 250";
        context.fillStyle = `rgba(${tint}, ${fade * 0.3})`;
        context.fill();
        context.strokeStyle = `rgba(147, 197, 253, ${fade * 0.6})`;
        context.stroke();
      }
      for (const point of points) {
        const fade = 1 - (now - point.born) / LIFE_MS;
        context.fillStyle = `rgba(191, 219, 254, ${fade * 0.9})`;
        context.beginPath();
        context.arc(point.x, point.y, 1.8, 0, Math.PI * 2);
        context.fill();
      }

      const settled =
        Math.hypot(pointer.x - follower.x, pointer.y - follower.y) < 0.5;
      if (points.length || (follower.active && !settled))
        frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      if (!follower.active) {
        follower.x = emitted.x = pointer.x;
        follower.y = emitted.y = pointer.y;
        follower.active = true;
      }
      start();
    };
    const onLeave = () => {
      follower.active = false;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(section);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  );
}
