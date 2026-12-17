import type { Domain } from "@/features/domains/domains";

type DomainCardProps = {
  domain: Domain;
  index: number;
  // On md+, cards of the top row open upwards and the others downwards, so an
  // open card never spills over the other row.
  opensUp: boolean;
};

export default function DomainCard({
  domain,
  index,
  opensUp,
}: DomainCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    // The cell keeps the closed height; on md+ the open card grows out of it
    // without moving the other cards.
    <li className="relative md:h-28">
      <article
        tabIndex={0}
        className={`group rounded-xl border border-line bg-white/70 p-6 shadow-sm backdrop-blur transition-colors duration-300 outline-none hover:z-10 hover:border-brand-dark hover:bg-brand-dark hover:text-white focus-visible:z-10 focus-visible:border-brand-dark focus-visible:bg-brand-dark focus-visible:text-white md:absolute md:inset-x-0 md:min-h-28 ${opensUp ? "md:bottom-0" : "md:top-0"}`}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold">
            {number} — {domain.title}
          </h3>
          <span
            aria-hidden="true"
            className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
          >
            →
          </span>
        </div>

        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] motion-reduce:transition-none">
          <div className="min-h-0 overflow-hidden">
            <p className="pt-3 text-base text-white/85">{domain.description}</p>
            <ul className="flex flex-wrap gap-2 pt-3">
              {domain.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/30 px-3 py-1 text-sm"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </li>
  );
}
