type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <a
      href="#top"
      aria-label="AUCTA, retour en haut de page"
      className={`inline-flex items-center gap-2 font-extrabold tracking-tight ${className ?? ""}`}
    >
      <svg viewBox="0 0 32 28" aria-hidden="true" className="h-6 w-auto">
        <path d="M16 0 32 28h-7.5L16 12.6 7.5 28H0Z" fill="currentColor" />
        <path d="M14.4 17.5h3.2V28h-3.2Z" fill="var(--color-brand)" />
      </svg>
      <span className="text-xl">AUCTA</span>
    </a>
  );
}
