import DomainCard from "@/features/domains/DomainCard";
import { DOMAINS } from "@/features/domains/domains";

const OUTLINED = "text-transparent [-webkit-text-stroke:1px_var(--color-line)]";

export default function Domains() {
  return (
    <section
      id="expertises"
      data-nav-theme="light"
      aria-labelledby="domains-title"
      className="relative isolate overflow-hidden py-24 md:pb-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 select-none font-extrabold leading-none"
      >
        <span className={`absolute -top-4 left-4 text-[9rem] ${OUTLINED}`}>
          EXPERTISES
        </span>
        <span className={`absolute bottom-0 left-4 text-[12rem] ${OUTLINED}`}>
          AUCTA
        </span>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[1fr_2fr]">
        <div>
          <h2
            id="domains-title"
            className="text-4xl font-bold leading-tight tracking-tight"
          >
            Nos domaines
            <br />
            d’activité
          </h2>
          <p className="mt-6 max-w-xs border-l-2 border-ink pl-4 text-sm text-ink/70">
            Quatre pôles d’intervention pour concrétiser vos projets.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 md:gap-x-6 md:gap-y-28">
          {DOMAINS.map((domain, index) => (
            <DomainCard key={domain.title} domain={domain} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
