"use client";

import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "sending" | "done";

// When the "done" label rises: after the fill (0.5s delay + 1.3s).
const DONE_AT_MS = 1650;
// How long "Envoyé" stays before the button returns to its first look.
const RESET_AFTER_MS = 3000;
const SQUASH = "ease-[cubic-bezier(.35,-0.77,.67,1.88)]";
const FLY = "ease-[cubic-bezier(.34,-0.61,1,.64)]";
// Soft overshoot for the label dropping back in.
const SETTLE = "ease-[cubic-bezier(.34,1.56,.64,1)]";

// Pill submit button: on submit its label flies off, it squashes, fills with
// white from the left, then "Envoyé" rises and it springs back. Three seconds
// later the fill sweeps out to the right and the label drops back in.
export default function SendButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  // The form only fires submit once its fields are valid.
  useEffect(() => {
    const form = ref.current?.form;
    if (!form) return;
    const timers: number[] = [];
    const onSubmit = () => {
      setPhase("sending");
      timers.push(
        window.setTimeout(() => setPhase("done"), DONE_AT_MS),
        window.setTimeout(() => setPhase("idle"), DONE_AT_MS + RESET_AFTER_MS),
      );
    };
    form.addEventListener("submit", onSubmit);
    return () => {
      form.removeEventListener("submit", onSubmit);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <button
      ref={ref}
      type="submit"
      disabled={phase !== "idle"}
      className={`relative justify-self-start overflow-hidden rounded-full border-2 border-white px-20 text-base font-bold text-white transition-[padding,background-color] duration-400 motion-reduce:transition-none ${SQUASH} ${phase === "sending" ? "py-0" : "py-3.5"} ${phase === "idle" ? "hover:bg-white/10" : ""}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-0.5 h-[calc(100%-4px)] rounded-full bg-white motion-reduce:transition-none ${phase === "idle" ? "right-0.5 w-0 transition-[width] duration-700 ease-in-out" : "left-0.5 w-[calc(100%-4px)] transition-[width] delay-500 duration-1300 ease-in-out"}`}
      />
      <span
        aria-hidden={phase !== "idle"}
        className={`relative block transition-transform motion-reduce:transition-none ${phase === "idle" ? `delay-300 duration-600 ${SETTLE}` : `-translate-y-[350%] scale-0 duration-350 ${FLY}`}`}
      >
        Envoyer
      </span>
      <span
        aria-hidden={phase !== "done"}
        className={`absolute inset-0 grid place-items-center text-[#1c356b] transition-transform motion-reduce:transition-none ${phase === "done" ? `duration-400 ${FLY}` : "translate-y-[300%] scale-0 duration-300 ease-in"}`}
      >
        Envoyé ✓
      </span>
    </button>
  );
}
