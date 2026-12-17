import Image from "next/image";

type LogoProps = {
  // "light" is the white logo for dark backgrounds.
  tone?: "light" | "dark";
  className?: string;
};

export default function Logo({ tone = "light", className }: LogoProps) {
  return (
    <a
      href="#top"
      aria-label="AUCTA, retour en haut de page"
      className={`inline-flex items-center ${className ?? ""}`}
    >
      <Image
        src={
          tone === "light" ? "/logo-aucta-light.png" : "/logo-aucta-dark.png"
        }
        alt=""
        width={573}
        height={150}
        priority
        className="h-8 w-auto"
      />
    </a>
  );
}
