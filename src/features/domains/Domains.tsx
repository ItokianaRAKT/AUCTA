import DomainsBackdrop from "@/features/domains/DomainsBackdrop";
import DomainCard from "@/features/domains/DomainCard";
import { DOMAINS } from "@/features/domains/domains";

export default function Domains() {
  return (
    <section
      id="expertises"
      data-nav-theme="light"
      aria-labelledby="domains-title"
      className="relative isolate flex min-h-svh scroll-mt-0 flex-col justify-center overflow-hidden pt-24 pb-8"
    >
      <DomainsBackdrop />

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

        <ul className="grid gap-4 md:grid-cols-2 md:gap-x-6 md:gap-y-16">
          {DOMAINS.map((domain, index) => (
            <DomainCard
              key={domain.title}
              domain={domain}
              index={index}
              opensUp={index < 2}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
