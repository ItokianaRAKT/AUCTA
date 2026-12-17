import Logo from "@/components/ui/Logo";
import NavLinks from "@/components/layout/NavLinks";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 border-b border-white/10 text-white">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6"
      >
        <Logo />
        <NavLinks className="hidden text-sm md:flex" />
        <a
          href="#contact"
          className="rounded-md border border-white/15 bg-navy-700 px-4 py-2 text-sm font-semibold transition-colors hover:bg-brand-dark"
        >
          Contact / Projet
        </a>
      </nav>
    </header>
  );
}
