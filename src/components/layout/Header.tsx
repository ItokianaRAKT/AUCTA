"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import MenuButton from "@/components/layout/MenuButton";
import MobileMenu from "@/components/layout/MobileMenu";
import NavLinks from "@/components/layout/NavLinks";
import { useNavTheme, type NavTheme } from "@/hooks/useNavTheme";
import { NAV_HEIGHT } from "@/lib/navigation";

const THEME_CLASSES: Record<NavTheme, string> = {
  dark: "bg-navy/50 text-white border-white/10",
  light: "bg-mist/80 text-ink border-line",
  brand: "bg-[#1c356b]/90 text-white border-white/10",
};

export default function Header() {
  const theme = useNavTheme(NAV_HEIGHT + 1);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${THEME_CLASSES[theme]}`}
    >
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6"
      >
        {/* Square brand picture on its own light tile, legible on every theme. */}
        <a
          href="#top"
          aria-label="AUCTA, retour en haut de page"
          className="shrink-0 overflow-hidden rounded-lg ring-1 ring-black/5"
        >
          <Image
            src="/logo-aucta-icon.png"
            alt=""
            width={160}
            height={160}
            priority
            className="size-11"
          />
        </a>
        <NavLinks className="hidden text-base md:flex" />
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="rounded-md border border-white/15 bg-navy-700 px-4 py-2 text-base font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Contact
          </a>
          <MenuButton
            open={menuOpen}
            controls="mobile-menu"
            onToggle={() => setMenuOpen((open) => !open)}
          />
        </div>
      </nav>
      <MobileMenu
        id="mobile-menu"
        open={menuOpen}
        onNavigate={() => setMenuOpen(false)}
      />
    </header>
  );
}
