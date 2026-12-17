import SectionLabel from "@/components/ui/SectionLabel";
import ApproachStep from "@/features/approach/ApproachStep";
import { STEPS } from "@/features/approach/steps";

export default function Approach() {
  return (
    <section id="approche" aria-labelledby="approach-title" className="py-24">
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
