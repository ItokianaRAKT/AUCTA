import { NAV_LINKS } from "@/lib/navigation";

type NavLinksProps = {
  className?: string;
};

export default function NavLinks({ className }: NavLinksProps) {
  return (
    <ul className={`flex items-center gap-4 ${className ?? ""}`}>
      {NAV_LINKS.map((link, index) => (
        <li key={link.href} className="flex items-center gap-4">
          {index > 0 && (
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
          )}
          <a
            href={link.href}
            className="transition-opacity hover:opacity-70 focus-visible:opacity-70"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
