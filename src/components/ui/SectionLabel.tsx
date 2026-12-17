import type { ReactNode } from "react";

type SectionLabelProps = {
  children: ReactNode;
  className?: string;
};

export default function SectionLabel({
  children,
  className,
}: SectionLabelProps) {
  return (
    <p
      className={`font-mono text-xs tracking-[0.2em] uppercase opacity-60 ${className ?? ""}`}
    >
      {children}
    </p>
  );
}
