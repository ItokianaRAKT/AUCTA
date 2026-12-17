import DomainsBackdrop from "@/features/domains/DomainsBackdrop";
import DomainCard from "@/features/domains/DomainCard";
import { DOMAINS } from "@/features/domains/domains";

export default function Domains() {
  return (
    <section
      id="expertises"
      data-nav-theme="light"
      aria-labelledby="domains-title"
      className="relative isolate flex min-h-svh scroll-mt-0 flex-col justify-center overflow-hidden pt-64 pb-12 lg:pt-24 lg:pb-8"
    >
      <DomainsBackdrop />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2
            id="domains-title"
            className="text-4xl font-bold leading-tight tracking-tight"
          >
            Nos domaines
            <br />
            d’activité
          </h2>
          <p className="mt-6 max-w-sm border-l-2 border-deep pl-4 text-lg text-deep/80">
            Quatre pôles d’intervention pour concrétiser vos projets.
          </p>
        </div>

        <ul className="grid auto-rows-fr gap-4 md:grid-cols-2 md:gap-6">
          {DOMAINS.map((domain, index) => (
            <DomainCard key={domain.title} domain={domain} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
