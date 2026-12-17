"use client";

import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "sending" | "done";

// When the "done" label rises: after the fill (0.5s delay + 1.3s).
const DONE_AT_MS = 1650;
const SQUASH = "ease-[cubic-bezier(.35,-0.77,.67,1.88)]";
const FLY = "ease-[cubic-bezier(.34,-0.61,1,.64)]";

// Pill submit button: on submit its label flies off, it squashes, fills with
// white from the left, then "Envoyé" rises and it springs back.
export default function SendButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  // The form only fires submit once its fields are valid.
  useEffect(() => {
    const form = ref.current?.form;
    if (!form) return;
    let timer: number | undefined;
    const onSubmit = () => {
      setPhase("sending");
      timer = window.setTimeout(() => setPhase("done"), DONE_AT_MS);
    };
    form.addEventListener("submit", onSubmit);
    return () => {
      form.removeEventListener("submit", onSubmit);
      window.clearTimeout(timer);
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
        className={`absolute top-0.5 left-0.5 h-[calc(100%-4px)] rounded-full bg-white motion-reduce:transition-none ${phase === "idle" ? "w-0" : "w-[calc(100%-4px)] transition-[width] delay-500 duration-1300 ease-in-out"}`}
      />
      <span
        aria-hidden={phase !== "idle"}
        className={`relative block transition-transform duration-350 motion-reduce:transition-none ${FLY} ${phase === "idle" ? "" : "-translate-y-[350%] scale-0"}`}
      >
        Envoyer
      </span>
      <span
        aria-hidden={phase !== "done"}
        className={`absolute inset-0 grid place-items-center text-[#1c356b] transition-transform duration-400 motion-reduce:transition-none ${FLY} ${phase === "done" ? "" : "translate-y-[300%] scale-0"}`}
      >
        Envoyé ✓
      </span>
    </button>
  );
}
