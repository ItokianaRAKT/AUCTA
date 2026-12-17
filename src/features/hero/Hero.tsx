"use client";

import { useRef } from "react";
import HeroSceneLoader from "@/three/components/HeroSceneLoader";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[640px] h-svh flex-col justify-end overflow-hidden bg-navy text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#1a2b4d_0%,#0d1830_55%,#070d1a_100%)]"
      />
      <HeroSceneLoader eventSource={sectionRef} />

      <div className="pointer-events-none relative mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <h1
            id="hero-title"
            className="text-3xl font-bold leading-tight tracking-tight md:text-4xl"
          >
            <span className="sr-only">AUCTA. </span>
            Imaginer autrement.
            <br />
            Construire concrètement.
          </h1>
          <p className="mt-4 text-sm text-white/70">
            Solutions web, outils métier et automatisation numérique à
            Madagascar.
          </p>
        </div>

        <div className="pointer-events-auto flex flex-col items-start gap-4 md:items-end">
          <a
            href="#contact"
            className="rounded-md border border-white/15 bg-navy-700 px-5 py-3 text-sm font-semibold transition-colors hover:bg-brand-dark"
          >
            Lancer un projet <span aria-hidden="true">→</span>
          </a>
          <a
            href="#expertises"
            className="text-xs text-white/60 transition-colors hover:text-white"
          >
            Explorer <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
