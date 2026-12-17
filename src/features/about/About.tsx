import AboutPillars from "@/features/about/AboutPillars";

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
          <h2
            id="about-title"
            className="text-3xl leading-tight font-bold tracking-tight md:text-4xl"
          >
            « La technologie n’a de valeur que si elle{" "}
            <span className="text-brand">simplifie le réel</span>. »
          </h2>
          <p className="mt-6 max-w-lg text-base text-deep/80">
            AUCTA est un studio d’ingénierie numérique basé à Madagascar. Nous
            concevons des solutions sur mesure qui répondent à des besoins
            concrets et accompagnent la croissance de nos clients.
          </p>
        </div>

        <AboutPillars />
      </div>
    </section>
  );
}
