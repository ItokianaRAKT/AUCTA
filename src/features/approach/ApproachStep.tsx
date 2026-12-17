import type { CSSProperties } from "react";
import type { Step } from "@/features/approach/steps";

type ApproachStepProps = {
  step: Step;
  index: number;
  isLast: boolean;
};

// Distance from the row top to the centre of the number box and dot.
const AXIS = "top-7";

type SegmentProps = {
  className: string;
  axis: "x" | "y";
  // "in" lights before the step's dot, "out" after it.
  flow: "in" | "out";
};

function Segment({ className, axis, flow }: SegmentProps) {
  return (
    <span aria-hidden="true" className={`absolute bg-line ${className}`}>
      <span
        data-light={flow}
        className={`absolute inset-0 bg-brand ${axis === "y" ? "origin-top" : "origin-left"}`}
      />
    </span>
  );
}

export default function ApproachStep({
  step,
  index,
  isLast,
}: ApproachStepProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <li
      data-step
      style={{ "--i": index } as CSSProperties}
      className="ml-[calc(var(--i)*var(--step))] flex gap-5 pb-10"
    >
      <span
        data-number
        aria-hidden="true"
        className="grid size-14 shrink-0 place-items-center rounded-lg border border-line bg-white/70 font-mono text-2xl text-brand shadow-sm"
      >
        {number}
      </span>

      <span aria-hidden="true" className="relative w-3 shrink-0 -mb-10">
        {index > 0 && (
          <Segment flow="in" axis="y" className="left-[5px] top-0 h-7 w-0.5" />
        )}
        {!isLast && (
          <>
            <Segment
              flow="out"
              axis="y"
              className={`left-[5px] ${AXIS} bottom-0 w-0.5`}
            />
            <Segment
              flow="out"
              axis="x"
              className="bottom-0 left-[5px] h-0.5 w-[calc(var(--step)+2px)]"
            />
          </>
        )}
        <span
          data-dot
          className={`absolute left-0 ${AXIS} size-3 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_12px_2px_rgba(45,88,200,0.6)]`}
        />
      </span>

      <div data-text className="pt-3">
        <h3 className="text-lg font-semibold">
          {number}. {step.title}
        </h3>
        <p className="mt-1 text-base text-deep/80">{step.description}</p>
      </div>
    </li>
  );
}
