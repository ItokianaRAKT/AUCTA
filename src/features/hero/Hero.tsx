"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations";
import { NAV_HEIGHT } from "@/lib/navigation";
import HeroSceneLoader from "@/three/components/HeroSceneLoader";
import type { HeroBand } from "@/three/utils/heroLayout";

// Breathing room kept between the letters and the navbar or the copy, in px.
const BAND_GAP = 16;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [band, setBand] = useState<HeroBand>({ top: 0.1, bottom: 0.75 });

  // Measure the free band between the navbar and the copy, so the 3D letters
  // fit there on any screen.
  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    if (!section || !copy) return;
    const measure = () => {
      const height = section.clientHeight;
      setBand({
        top: (NAV_HEIGHT + BAND_GAP) / height,
        // offsetTop ignores the copy's scroll fade transform.
        bottom: (copy.offsetTop - BAND_GAP) / height,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(copy);
    return () => observer.disconnect();
  }, []);

  // Pin the hero for two screens of scroll while the camera flies into the
  // white of the "C". Without pin spacing the spacer, then the next section,
  // scroll up underneath, so when the hero fades out the next section is
  // already in place, as if revealed from inside the letter.
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=200%",
              pin: true,
              pinSpacing: false,
              scrub: true,
              onUpdate: ({ progress }) => {
                progressRef.current = progress;
                section.dataset.navTheme = progress > 0.9 ? "light" : "dark";
              },
            },
          })
          .to("[data-hero-copy]", { autoAlpha: 0, y: -24, duration: 0.2 }, 0)
          // Let the pointer through to the cards as soon as they show through.
          .set(section, { pointerEvents: "none" }, 0.88)
          .to(section, { autoAlpha: 0, duration: 0.12 }, 0.88)
          .set({}, {}, 1);

        return () => {
          progressRef.current = 0;
          section.dataset.navTheme = "dark";
        };
      });
    },
    { scope: sectionRef },
  );

  return (
    <>
      <section
        ref={sectionRef}
        data-nav-theme="dark"
        aria-labelledby="hero-title"
        className="relative z-10 isolate flex min-h-[640px] h-svh flex-col justify-end overflow-hidden bg-navy text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#1a2b4d_0%,#0d1830_55%,#070d1a_100%)]"
        />
        <HeroSceneLoader
          eventSource={sectionRef}
          progress={progressRef}
          band={band}
        />
        {/* Keeps the copy legible over the orbiting words. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#070d1a]/90 via-[#070d1a]/50 to-transparent lg:h-1/3"
        />

        <div
          ref={copyRef}
          data-hero-copy
          className="pointer-events-none relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-10"
        >
          <div>
            <h1
              id="hero-title"
              className="text-[1.75rem] font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl"
            >
              <span className="sr-only">AUCTA. </span>
              Imaginer autrement.
              <br />
              Construire concrètement.
            </h1>
            <p className="mt-3 text-base text-white/70 lg:mt-4 lg:text-lg">
              Solutions web, outils métier et automatisation numérique à
              Madagascar.
            </p>
          </div>

          <div className="pointer-events-auto flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-6 lg:flex-col lg:items-end lg:gap-4">
            <a
              href="#contact"
              className="rounded-md border border-white/15 bg-navy-700 px-5 py-3 text-center text-base font-semibold whitespace-nowrap transition-colors hover:bg-brand-dark"
            >
              Lancer un projet <span aria-hidden="true">→</span>
            </a>
            <a
              href="#expertises"
              className="text-center text-sm text-white/60 transition-colors hover:text-white"
            >
              Explorer <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>
      {/* Second screen of the pin; not needed when nothing is pinned. */}
      <div aria-hidden="true" className="h-svh motion-reduce:hidden" />
    </>
  );
}
