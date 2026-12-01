"use client";

import { motion } from "motion/react";
import { LOGO_STROKE, LOGO_SVG_PATHS, LOGO_VIEWBOX } from "./logoPaths";

type Props = {
  className?: string;
  /** Animate the strokes drawing themselves in. */
  draw?: boolean;
  glow?: boolean;
  title?: string;
};

export default function Logo({ className, draw = false, glow = false, title = "NOMU" }: Props) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label={title} fill="none">
      {glow && (
        <defs>
          <filter id="nomu-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}
      <g stroke="currentColor" strokeWidth={LOGO_STROKE} filter={glow ? "url(#nomu-glow)" : undefined}>
        {LOGO_SVG_PATHS.map((d, i) =>
          draw ? (
            <motion.path
              key={i}
              d={d}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ pathLength: { duration: 1.1, delay: 0.15 + i * 0.14, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.01, delay: 0.15 + i * 0.14 } }}
            />
          ) : (
            <path key={i} d={d} />
          ),
        )}
      </g>
    </svg>
  );
}
