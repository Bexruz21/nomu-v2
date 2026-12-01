"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Logo from "./Logo";
import { EASE } from "./motion";

function markReady() {
  (window as unknown as { __nomuReady?: boolean }).__nomuReady = true;
  window.dispatchEvent(new Event("nomu:ready"));
}

/** The logo draws itself in neon, then the curtain lifts. Skipped for reduced motion. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      markReady();
      onDone();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => setShow(false), 2300);
    return () => {
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, [onDone]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = "";
        markReady();
        onDone();
      }}
    >
      {show && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-bg"
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="grid-bg absolute inset-0" />
          <motion.div
            exit={{ scale: 0.85, opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative text-mint"
          >
            <Logo draw glow className="w-40 md:w-56" />
            <motion.div
              className="mx-auto mt-10 h-px w-40 origin-left bg-mint/70 md:w-56"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.9, ease: [0.65, 0, 0.35, 1] }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
