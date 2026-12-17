"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations";

const PILLARS = [
  {
    title: "Clarté technique",
    description: "Architecture lisible et choix expliqués.",
  },
  {
    title: "Ancrage à Madagascar",
    description: "Expertise locale, standards internationaux.",
  },
  {
    title: "Construction durable",
    description: "Code propre, pensé pour évoluer.",
  },
];

export default function AboutPillars() {
  const listRef = useRef<HTMLUListElement>(null);

  // Side by side: only the first line shows at first; each text slides out of
  // its line, then the next line comes in from the left. Stacked (small
  // screens): each line drops into place, then its text slides out. Plays
  // once, never rewinds.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          stacked: "(max-width: 639px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { stacked, motion } = context.conditions ?? {};
          if (!motion) return;
          const lines = gsap.utils.toArray<HTMLElement>("[data-pillar-line]");
          const texts = gsap.utils.toArray<HTMLElement>("[data-pillar-text]");

          if (stacked) gsap.set(lines, { autoAlpha: 0, y: -40 });
          else gsap.set(lines.slice(1), { autoAlpha: 0, x: -24 });
          gsap.set(texts, { xPercent: -105 });

          const timeline = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 80%",
              once: true,
            },
          });
          texts.forEach((text, index) => {
            if (stacked)
              timeline.to(lines[index], {
                autoAlpha: 1,
                y: 0,
                duration: 0.35,
                ease: "power2.in",
              });
            else if (index > 0)
              timeline.to(lines[index], { autoAlpha: 1, x: 0, duration: 0.35 });
            timeline.to(text, { xPercent: 0, duration: 0.5 });
          });
        },
      );
    },
    { scope: listRef },
  );

  return (
    <ul ref={listRef} className="grid gap-6 sm:grid-cols-3">
      {PILLARS.map((pillar) => (
        <li key={pillar.title} className="relative">
          <span
            data-pillar-line
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-0.5 bg-brand"
          />
          {/* The clip makes the text appear to come out of the line. */}
          <div className="ml-0.5 overflow-hidden">
            <div data-pillar-text className="pl-3.5">
              <h3 className="text-lg font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-base text-deep/80">
                {pillar.description}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
