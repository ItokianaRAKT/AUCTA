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

  // Only the first line shows at first. Each text then slides out of its line,
  // and the next line comes in from the left. Plays once, never rewinds.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = gsap.utils.toArray<HTMLElement>("[data-pillar-line]");
        const texts = gsap.utils.toArray<HTMLElement>("[data-pillar-text]");

        gsap.set(lines.slice(1), { autoAlpha: 0, x: -24 });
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
          if (index > 0)
            timeline.to(lines[index], { autoAlpha: 1, x: 0, duration: 0.35 });
          timeline.to(text, { xPercent: 0, duration: 0.5 });
        });
      });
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
              <h3 className="text-base font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{pillar.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
