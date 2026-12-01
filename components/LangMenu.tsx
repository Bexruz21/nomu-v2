"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LANGS, type Lang } from "./content";
import { EASE } from "./motion";

const LABEL: Record<Lang, string> = { uz: "Tilni tanlang", ru: "Выбрать язык", en: "Choose language" };

/** Globe button → animated dropdown of languages. Keyboard: ↑/↓, Home/End, Enter, Esc. */
export default function LangMenu({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Focus the current language when the menu opens.
  useEffect(() => {
    if (open) {
      const i = LANGS.findIndex((l) => l.code === lang);
      requestAnimationFrame(() => items.current[i]?.focus());
    }
  }, [open, lang]);

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };

  const onMenuKey = (e: React.KeyboardEvent) => {
    const i = items.current.findIndex((el) => el === document.activeElement);
    const last = LANGS.length - 1;
    const go = (n: number) => {
      e.preventDefault();
      items.current[n]?.focus();
    };
    if (e.key === "ArrowDown") go(i >= last ? 0 : i + 1);
    else if (e.key === "ArrowUp") go(i <= 0 ? last : i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(last);
    else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") close(false);
  };

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${LABEL[lang]}: ${LANGS.find((l) => l.code === lang)?.label}`}
        className={`group flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-sm font-semibold transition-colors duration-200 ${
          open ? "border-mint/60 bg-mint/10 text-mint" : "border-white/10 bg-white/5 text-fg hover:border-mint/40 hover:text-mint"
        }`}
      >
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.6, ease: EASE }} className="flex">
          <Globe aria-hidden="true" size={18} />
        </motion.span>
        <span className="uppercase">{lang}</span>
        <ChevronDown aria-hidden="true" size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            role="menu"
            aria-label={LABEL[lang]}
            onKeyDown={onMenuKey}
            initial={{ opacity: 0, y: -8, scale: 0.95, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, scale: 0.97, filter: "blur(4px)" }}
            transition={{ duration: 0.25, ease: EASE }}
            className="absolute right-0 top-[calc(100%+0.6rem)] z-50 w-52 origin-top-right overflow-hidden rounded-2xl border border-mint/20 bg-black/90 p-1.5 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.9),0_0_40px_-12px_rgba(0,245,160,0.4)] backdrop-blur-xl"
          >
            {LANGS.map((l, i) => {
              const active = l.code === lang;
              return (
                <motion.button
                  key={l.code}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setLang(l.code);
                    close();
                  }}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25, ease: EASE }}
                  className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm outline-none transition-colors duration-150 focus-visible:bg-white/10 ${
                    active ? "bg-mint/15 text-mint" : "text-fg/85 hover:bg-white/5 hover:text-fg"
                  }`}
                >
                  <span className={`flex h-7 w-9 items-center justify-center rounded-lg text-[0.7rem] font-bold uppercase ${active ? "bg-mint text-on-mint" : "bg-white/10 text-fg/80"}`}>
                    {l.code}
                  </span>
                  <span className="flex-1">{l.label}</span>
                  {active && <Check aria-hidden="true" size={16} />}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
