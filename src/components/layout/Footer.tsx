import NavLinks from "@/components/layout/NavLinks";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer data-nav-theme="dark" className="bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-8 text-sm text-white/60 md:flex-row md:justify-between">
        <Logo className="text-white" />
        <nav aria-label="Navigation du pied de page">
          <NavLinks />
        </nav>
        <p>© 2026 AUCTA — Madagascar</p>
      </div>
    </footer>
  );
}
