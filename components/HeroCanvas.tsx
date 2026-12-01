"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useReducedMotion } from "./useReducedMotion";

// Lazy-load the WebGL bundle so text renders instantly.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden="true" />,
});

const LITE_QUERY = "(max-width: 767px), (pointer: coarse)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(LITE_QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/** Fixed full-page WebGL layer: the neon NOMU logo travels with the scroll. */
export default function HeroCanvas({ label }: { label: string }) {
  const reduced = useReducedMotion();
  // Phones / touch: no reflections or post-processing.
  const lite = useSyncExternalStore(subscribe, () => window.matchMedia(LITE_QUERY).matches, () => true);

  return (
    <div role="img" aria-label={label} className="pointer-events-none fixed inset-0 z-0">
      <HeroScene reduced={reduced} lite={lite} />
    </div>
  );
}
