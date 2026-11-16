import type { ReactNode } from "react";
import { OT } from "@/lib/offtempo-palette";

const TONES = {
  blue: OT.blueDeep,
  orange: OT.orange,
  purple: OT.crimson,
  green: OT.blue,
  rosewood: OT.rosewood,
} as const;

type SectionEyebrowProps = {
  children: ReactNode;
  tone?: keyof typeof TONES;
  className?: string;
};

export function SectionEyebrow({
  children,
  tone = "blue",
  className = "",
}: SectionEyebrowProps) {
  return (
    <p
      className={`ot-type-eyebrow ${className}`.trim()}
      style={{ color: TONES[tone] }}
    >
      {children}
    </p>
  );
}