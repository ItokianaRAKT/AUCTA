type MenuButtonProps = {
  open: boolean;
  controls: string;
  onToggle: () => void;
};

const BAR =
  "absolute left-0 h-0.5 w-5 rounded-full bg-current transition duration-300";

// Three bars that cross into an X when the menu is open.
export default function MenuButton({
  open,
  controls,
  onToggle,
}: MenuButtonProps) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
      onClick={onToggle}
      className="grid size-11 place-items-center rounded-md border border-current/15 md:hidden"
    >
      <span aria-hidden="true" className="relative block h-3.5 w-5">
        <span
          className={`${BAR} top-0 ${open ? "translate-y-1.5 rotate-45" : ""}`}
        />
        <span className={`${BAR} top-1.5 ${open ? "opacity-0" : ""}`} />
        <span
          className={`${BAR} top-3 ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
        />
      </span>
    </button>
  );
}
