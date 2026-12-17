import { NAV_LINKS } from "@/lib/navigation";

type MobileMenuProps = {
  id: string;
  open: boolean;
  onNavigate: () => void;
};

// Panel under the navbar on small screens; it unfolds with the header theme.
export default function MobileMenu({ id, open, onNavigate }: MobileMenuProps) {
  return (
    <div
      id={id}
      inert={!open}
      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
    >
      <div className="overflow-hidden">
        <ul className="px-6 pb-4 text-lg font-medium">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-t border-current/10">
              <a href={link.href} onClick={onNavigate} className="block py-3">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
