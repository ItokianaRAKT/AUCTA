import SectionLabel from "@/components/ui/SectionLabel";

const PILLARS = [
  {
    title: "Clarté technique",
    description: "Architecture lisible et choix expliqués.",
  },
  {
    title: "Ancrage à Madagascar",
    description: "Expertise locale, standards internationaux.",
  },
  {
    title: "Construction durable",
    description: "Code propre, pensé pour évoluer.",
  },
];

export default function About() {
  return (
    <section
      id="vision"
      data-nav-theme="light"
      aria-labelledby="about-title"
      className="py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionLabel>À propos / Vision</SectionLabel>
          <h2
            id="about-title"
            className="mt-3 text-3xl leading-tight font-bold tracking-tight md:text-4xl"
          >
            « La technologie n’a de valeur que si elle{" "}
            <span className="text-brand">simplifie le réel</span>. »
          </h2>
          <p className="mt-6 max-w-lg text-sm text-ink/70">
            AUCTA est un studio d’ingénierie numérique basé à Madagascar. Nous
            concevons des solutions sur mesure qui répondent à des besoins
            concrets et accompagnent la croissance de nos clients.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-3">
          {PILLARS.map((pillar) => (
            <li key={pillar.title} className="border-l-2 border-brand pl-4">
              <h3 className="text-sm font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-xs text-ink/70">{pillar.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
