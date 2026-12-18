// Pinned commit so an upstream rename never breaks an icon.
const PAPICONS_URL =
  "https://cdn.jsdelivr.net/gh/PapillonApp/Papicons@ee33ded8237fe6d9ebdb9ae65cc1d013e742d6a9/icons";

type PapIconProps = {
  /** File name in the Papicons `icons/` folder, without `.svg` (e.g. "map-pin"). */
  name: string;
  className?: string;
};

// Papicons SVG served from the CDN, used as a mask so it takes `currentColor`.
export default function PapIcon({ name, className = "size-5" }: PapIconProps) {
  const mask = `url(${PAPICONS_URL}/${name}.svg) center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ mask, WebkitMask: mask }}
    />
  );
}
