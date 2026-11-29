import { useId } from "react";

/**
 * Paper-cut helpers for the signature SVGs. Colours come from tokens.css via var(), which works in
 * SVG fill and stroke attributes. Shadows are the only place black is used.
 */

/** A unique, CSS-safe id for filters and clip paths inside one SVG. */
export function useSvgId(prefix: string) {
  return prefix + useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

/** Soft drop shadow that makes flat shapes look like layered paper. */
export function PaperShadow({ id, dy = 6, blur = 5, opacity = 0.35 }: { id: string; dy?: number; blur?: number; opacity?: number }) {
  return (
    <filter id={id} x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy={dy} stdDeviation={blur} floodColor="black" floodOpacity={opacity} />
    </filter>
  );
}

/** Rough width of a line of Inter text, for sizing SVG labels without measuring. */
export const textWidth = (text: string, size: number, weight = 700) => text.length * size * (weight >= 700 ? 0.58 : 0.54);

/** A raised hand, the icon for the hand-raise activity. Centred on (0, 0), about 1 unit = 1px at size 40. */
export function HandGlyph({ size = 40, fill = "var(--cream)" }: { size?: number; fill?: string }) {
  const s = size / 40;
  return (
    <g transform={`scale(${s})`} fill={fill}>
      <rect x={-11} y={-2} width={22} height={20} rx={7} />
      <rect x={-11} y={-16} width={5} height={18} rx={2.5} />
      <rect x={-5} y={-19} width={5} height={21} rx={2.5} />
      <rect x={1} y={-18} width={5} height={20} rx={2.5} />
      <rect x={7} y={-14} width={4.5} height={16} rx={2.25} />
      <rect x={-17} y={0} width={5} height={12} rx={2.5} transform="rotate(-30 -14.5 6)" />
    </g>
  );
}
