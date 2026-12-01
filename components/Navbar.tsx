"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import LangMenu from "./LangMenu";
import { Magnetic, EASE } from "./motion";
import { CONTACTS, type Dict, type Lang } from "./content";

type LenisLike = { stop: () => void; start: () => void };
const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

export default function Navbar({ t, lang, setLang }: { t: Dict; lang: Lang; setLang: (l: Lang) => void }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  // Hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 300 && !open);
  });

  // Track which section is on screen.
  useEffect(() => {
    const ids = t.nav.map(([, h]) => h.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [t.nav]);

  // Lock scroll + Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    lenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis()?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pill = hover ?? active;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-5"
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <nav
          aria-label="Main"
          className={`flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border px-3 py-2 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 md:px-4 ${
            scrolled
              ? "border-mint/15 bg-black/70 shadow-[0_0_40px_-12px_rgba(0,245,160,0.35)]"
              : "border-white/10 bg-black/30"
          }`}
        >
          <a href="#top" aria-label="NOMU" className="flex min-h-11 items-center pl-2 text-mint">
            <Logo className="h-8 w-auto drop-shadow-[0_0_8px_rgba(0,245,160,0.6)]" />
          </a>

          <ul className="hidden items-center gap-1 md:flex" onPointerLeave={() => setHover(null)}>
            {t.nav.map(([label, href]) => (
              <li key={href} className="relative">
                <a
                  href={href}
                  onPointerEnter={() => setHover(href)}
                  aria-current={active === href ? "true" : undefined}
                  className={`relative z-10 inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200 ${
                    pill === href ? "text-on-mint" : "text-fg/75 hover:text-fg"
                  }`}
                >
                  {label}
                </a>
                {pill === href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-mint shadow-[0_0_24px_rgba(0,245,160,0.5)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LangMenu lang={lang} setLang={setLang} />

            <div className="hidden md:block">
              <Magnetic>
                <a
                  href="#contact"
                  className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-fg px-5 text-sm font-semibold text-black transition-colors duration-300 hover:bg-mint"
                >
                  {t.cta}
                  <ArrowUpRight aria-hidden="true" size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                </a>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-mint text-on-mint md:hidden"
            >
              <Menu aria-hidden="true" size={20} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.menu}
            className="fixed inset-0 z-[70] flex flex-col bg-black px-6 pb-10 pt-5"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid-bg pointer-events-none absolute inset-0" />
            <div className="relative flex items-center justify-between">
              <Logo className="h-9 w-auto text-mint" />
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                aria-label={t.close}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 text-fg"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </div>
            <ul className="relative mt-16 space-y-2">
              {[...t.nav, [t.cta, "#contact"] as const].map(([label, href], i) => (
                <li key={href} className="overflow-hidden">
                  <motion.a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center justify-between border-b border-white/10 py-3 font-display text-3xl font-medium"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: EASE }}
                  >
                    {label}
                    <ArrowUpRight aria-hidden="true" size={22} className="text-mint" />
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="relative mt-auto flex gap-6 text-sm text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
            >
              <a href={CONTACTS.instagram} target="_blank" rel="noopener noreferrer" className="min-h-11 py-3 hover:text-mint">Instagram</a>
              <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" className="min-h-11 py-3 hover:text-mint">Telegram</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
