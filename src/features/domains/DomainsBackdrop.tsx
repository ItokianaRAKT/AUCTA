"use client";

import { useEffect, useRef } from "react";

const SPOTLIGHT_RADIUS = 220;

function OutlinedWords({ stroke }: { stroke: string }) {
  const style = { WebkitTextStroke: `1px ${stroke}` };
  return (
    <div className="text-transparent">
      <span
        style={style}
        className="absolute top-24 left-4 text-[clamp(3rem,12vw,9rem)]"
      >
        EXPERTISES
      </span>
      <span
        style={style}
        className="absolute bottom-0 left-4 text-[clamp(4rem,22vw,12rem)]"
      >
        AUCTA
      </span>
    </div>
  );
}

// Outlined background words; around the cursor they turn blue inside a soft,
// borderless circle.
export default function DomainsBackdrop() {
  const backdropRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const spotlight = spotlightRef.current;
    // The backdrop ignores the pointer, so listen on the section around it.
    const section = backdrop?.parentElement;
    if (!backdrop || !spotlight || !section) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = backdrop.getBoundingClientRect();
      spotlight.style.setProperty("--x", `${event.clientX - rect.left}px`);
      spotlight.style.setProperty("--y", `${event.clientY - rect.top}px`);
      spotlight.style.opacity = "1";
    };
    const onLeave = () => {
      spotlight.style.opacity = "0";
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={backdropRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 font-extrabold leading-none select-none"
    >
      <OutlinedWords stroke="#aeb8cc" />
      <div
        ref={spotlightRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          maskImage: `radial-gradient(circle ${SPOTLIGHT_RADIUS}px at var(--x) var(--y), #000 55%, transparent 100%)`,
        }}
      >
        <OutlinedWords stroke="var(--color-brand)" />
      </div>
    </div>
  );
}
