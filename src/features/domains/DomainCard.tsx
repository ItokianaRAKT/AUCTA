import type { Domain } from "@/features/domains/domains";

type DomainCardProps = {
  domain: Domain;
  index: number;
};

const OPEN =
  "group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0";

export default function DomainCard({ domain, index }: DomainCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <li>
      {/* The card already holds the room for its details and only reveals
          them, so opening one never resizes it or touches its neighbours. */}
      <article
        tabIndex={0}
        className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-line bg-white/70 p-6 shadow-sm backdrop-blur transition-colors duration-300 outline-none hover:border-brand-dark hover:bg-brand-dark hover:text-white focus-visible:border-brand-dark focus-visible:bg-brand-dark focus-visible:text-white"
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

        {/* Hidden until hover only where hovering is possible; touch screens always show it. */}
        <div
          className={`transition duration-300 ease-out motion-reduce:transition-none can-hover:translate-y-2 can-hover:opacity-0 ${OPEN}`}
        >
          <p className="text-base text-deep/80 transition-colors group-hover:text-white/85 group-focus-visible:text-white/85">
            {domain.description}
          </p>
          <ul className="flex flex-wrap gap-2 pt-3">
            {domain.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-3 py-1 text-sm transition-colors group-hover:border-white/30 group-focus-visible:border-white/30"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </li>
  );
}
