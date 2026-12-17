"use client";

import { useRef } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import ApproachStep from "@/features/approach/ApproachStep";
import { STEPS } from "@/features/approach/steps";
import { gsap, useGSAP } from "@/lib/animations";

const UNLIT = "#c5ccd9";

export default function Approach() {
  const sectionRef = useRef<HTMLElement>(null);

  // Lit by default; the dim start state only exists while the animation runs,
  // so reduced motion (or no JS) shows the finished path.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]");

        gsap.set("[data-light]", { scaleX: 0, scaleY: 0 });
        gsap.set("[data-dot]", {
          backgroundColor: UNLIT,
          boxShadow: "0 0 0 0 rgba(45,88,200,0)",
        });
        gsap.set("[data-number]", { color: UNLIT });
        gsap.set("[data-text]", { autoAlpha: 0.15, y: 8 });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-steps]",
            start: "top 75%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        });

        // The light travels down the path: into the dot, lights the step,
        // then flows on towards the next one.
        steps.forEach((step) => {
          const light = (flow: "in" | "out") =>
            step
              .querySelectorAll(`[data-light="${flow}"]`)
              .forEach((segment) => {
                timeline.to(segment, { scaleX: 1, scaleY: 1, duration: 0.4 });
              });

          light("in");
          timeline
            .to(step.querySelector("[data-dot]"), {
              backgroundColor: "#2d58c8",
              boxShadow: "0 0 12px 2px rgba(45,88,200,0.6)",
              duration: 0.2,
            })
            .to(
              step.querySelector("[data-number]"),
              { color: "#2d58c8", duration: 0.2 },
              "<",
            )
            .to(
              step.querySelector("[data-text]"),
              { autoAlpha: 1, y: 0, duration: 0.4 },
              "<",
            );
          light("out");
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="approche"
      data-nav-theme="light"
      aria-labelledby="approach-title"
      className="py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionLabel>02 / Approche</SectionLabel>
          <h2
            id="approach-title"
            className="mt-3 text-4xl leading-tight font-bold tracking-tight"
          >
            Une méthode claire,
            <br />
            étape par étape.
          </h2>
        </div>

        <ol data-steps className="[--step:0px] md:[--step:2.5rem]">
          {STEPS.map((step, index) => (
            <ApproachStep
              key={step.title}
              step={step}
              index={index}
              isLast={index === STEPS.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
