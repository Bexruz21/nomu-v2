"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Check,
  Clapperboard,
  Compass,
  GraduationCap,
  Palette,
  Send,
  ShieldCheck,
  Target,
} from "lucide-react";
import HeroCanvas from "./HeroCanvas";
import Preloader from "./Preloader";
import Navbar from "./Navbar";
import SmoothScroll from "./SmoothScroll";
import ContactForm from "./ContactForm";
import Logo from "./Logo";
import { EASE, Magnetic, Reveal, ScrollWords, SplitWords, TiltCard } from "./motion";
import { CONTACTS, content, type Dict, type Lang } from "./content";

const SERVICE_ICONS = [Compass, Palette, Clapperboard, Target, BarChart3];

function Instagram({ size = 22, ...rest }: { size?: number } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-mint">
      <span aria-hidden="true" className="h-2 w-5 rounded-full border-2 border-mint" />
      {children}
    </p>
  );
}

const H2 = "font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em]";

/* ───────────────────────── Hero ───────────────────────── */

function Hero({ t, ready }: { t: Dict; ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const show = (d: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, delay: d, ease: EASE },
  });
  const h = "block font-display text-[clamp(2rem,5.6vw,5.4rem)] font-bold leading-[1] tracking-[-0.04em] sm:whitespace-nowrap";

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-32 md:items-center md:pb-0">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent md:bg-gradient-to-r md:from-black/85 md:via-black/10 md:to-transparent" />

      <motion.div style={{ y, opacity }} className="relative mx-auto w-full max-w-7xl px-4 md:px-8">
        <motion.p {...show(0)} className="mb-8 inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-mint backdrop-blur">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
          </span>
          {t.hero.badge}
        </motion.p>

        <h1>
          <SplitWords key={t.hero.line1} text={t.hero.line1} className={h} animateOnMount play={ready} delay={0.05} />
          <SplitWords key={t.hero.line2} text={t.hero.line2} className={h} animateOnMount play={ready} delay={0.18} />
          <SplitWords key={t.hero.line3} text={t.hero.line3} className={`${h} neon-text`} animateOnMount play={ready} delay={0.31} />
        </h1>

        <motion.p {...show(0.55)} className="mt-8 max-w-xl text-lg leading-relaxed text-fg/75 md:text-xl">
          {t.hero.sub}
        </motion.p>

        <motion.div {...show(0.7)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Magnetic>
            <a href="#contact" className="group relative inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-mint px-8 font-semibold text-on-mint shadow-[0_0_40px_-6px_rgba(0,245,160,0.7)] transition-shadow duration-300 hover:shadow-[0_0_60px_-2px_rgba(0,245,160,0.9)] sm:w-auto">
              <span aria-hidden="true" className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/50 blur-md transition-transform duration-700 group-hover:translate-x-[420%]" />
              <span className="relative">{t.hero.primary}</span>
              <ArrowRight aria-hidden="true" size={18} className="relative transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#services" className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 font-medium backdrop-blur transition-colors duration-300 hover:border-mint/60 hover:text-mint sm:w-auto">
              {t.hero.secondary}
            </a>
          </Magnetic>
        </motion.div>

        <motion.ul {...show(0.85)} className="mt-12 flex flex-wrap gap-2">
          {t.hero.chips.map((c) => (
            <li key={c} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm text-fg/80 backdrop-blur">
              <Check aria-hidden="true" size={14} className="text-mint" /> {c}
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.a
        href="#niches"
        aria-label={t.hero.scroll}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 right-6 hidden min-h-11 items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted md:flex"
      >
        {t.hero.scroll}
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-mint"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}

/* ───────────────────────── Marquee ───────────────────────── */

function Marquee({ words }: { words: readonly string[] }) {
  const row = [...words, ...words];
  const item = (w: string, i: number, outline: boolean) => (
    <span key={i} className="flex items-center gap-10 pr-10">
      <span className={`font-display text-4xl font-bold uppercase md:text-6xl ${outline ? "text-transparent [-webkit-text-stroke:1px_rgba(0,245,160,0.6)]" : "text-fg"}`}>{w}</span>
      <span className="h-5 w-10 rounded-full border-[3px] border-mint shadow-[0_0_12px_rgba(0,245,160,0.6)] md:h-7 md:w-14" />
    </span>
  );
  return (
    <div aria-hidden="true" className="relative z-10 -rotate-2 overflow-hidden border-y border-mint/20 bg-black/80 py-6 backdrop-blur">
      <motion.div className="flex w-max" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
        {row.map((w, i) => item(w, i, i % 2 === 1))}
      </motion.div>
    </div>
  );
}

/* ───────────────────────── Niches ───────────────────────── */

function Niches({ t }: { t: Dict }) {
  const icons = [GraduationCap, Building2];
  return (
    <section id="niches" className="mx-auto max-w-7xl px-4 py-28 md:px-8 md:py-40">
      <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
        <div>
          <Reveal><Eyebrow>{t.niches.eyebrow}</Eyebrow></Reveal>
          <h2 className={H2}><SplitWords key={t.niches.title} text={t.niches.title} /></h2>
        </div>
        <Reveal delay={0.15}><p className="max-w-md text-lg text-fg/70 md:justify-self-end">{t.niches.text}</p></Reveal>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {t.niches.items.map((n, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={n.title} delay={i * 0.12}>
              <TiltCard className="h-full rounded-[2rem]">
                <article className="relative flex h-full min-h-[26rem] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-surface/70 p-8 backdrop-blur-xl transition-colors duration-500 group-hover:border-mint/40 md:p-12">
                  <span aria-hidden="true" className="absolute -right-6 -top-10 font-display text-[10rem] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(0,245,160,0.18)]">
                    0{i + 1}
                  </span>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-mint/30 bg-mint/10 text-mint shadow-[0_0_30px_-8px_rgba(0,245,160,0.6)]">
                    <Icon aria-hidden="true" size={30} strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-10 font-display text-3xl font-semibold md:text-4xl">{n.title}</h3>
                  <p className="mt-4 max-w-md text-fg/70">{n.text}</p>
                  <ul className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
                    {n.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm text-fg/85">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint">
                          <Check aria-hidden="true" size={14} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────────── Services (sticky stacking cards) ───────────────────────── */

function ServiceCard({
  i, n, title, text, progress,
}: { i: number; n: number; title: string; text: string; progress: MotionValue<number> }) {
  const Icon = SERVICE_ICONS[i];
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.045]);
  // Cards stay opaque; a black veil darkens the ones that slide underneath.
  const veil = useTransform(progress, [i / n, Math.min(1, (i + 1) / n + 0.1)], [0, i === n - 1 ? 0 : 0.6]);
  return (
    <div className="sticky h-[22rem] md:h-[24rem]" style={{ top: `calc(7rem + ${i * 1.4}rem)` }}>
      <motion.article
        style={{ scale }}
        className="relative flex h-full origin-top flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0d1a15] to-[#050807] p-8 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.9)] md:flex-row md:items-end md:p-12"
      >
        <motion.div aria-hidden="true" style={{ opacity: veil }} className="pointer-events-none absolute inset-0 z-20 bg-black" />
        <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-mint/10 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm text-mint">0{i + 1}</span>
            <span className="h-px w-10 bg-mint/50" />
          </div>
          <h3 className="mt-6 font-display text-3xl font-semibold md:text-5xl">{title}</h3>
          <p className="mt-4 max-w-lg text-fg/70 md:text-lg">{text}</p>
        </div>
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center self-end rounded-3xl border border-mint/30 bg-mint/10 text-mint shadow-[0_0_40px_-10px_rgba(0,245,160,0.7)] md:h-28 md:w-28">
          <Icon aria-hidden="true" size={40} strokeWidth={1.3} />
        </div>
      </motion.article>
    </div>
  );
}

function Services({ t }: { t: Dict }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const items = t.services.items;
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-28 md:px-8 md:py-40">
      <div className="mb-14 text-center">
        <Reveal><Eyebrow>{t.services.eyebrow}</Eyebrow></Reveal>
        <h2 className={H2}><SplitWords key={t.services.title} text={t.services.title} /></h2>
      </div>
      <div ref={ref} className="relative space-y-6">
        {items.map(([title, text], i) => (
          <ServiceCard key={title} i={i} n={items.length} title={title} text={text} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Process ───────────────────────── */

function Process({ t }: { t: Dict }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="process" className="border-y border-white/5 bg-black/60 py-28 backdrop-blur-sm md:py-40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-16">
          <Reveal><Eyebrow>{t.process.eyebrow}</Eyebrow></Reveal>
          <h2 className={H2}><SplitWords key={t.process.title} text={t.process.title} /></h2>
        </div>
        <div ref={ref} className="relative">
          {/* progress rail: vertical on mobile, horizontal on desktop */}
          <div aria-hidden="true" className="absolute left-[1.15rem] top-0 h-full w-px bg-white/10 lg:left-0 lg:top-[1.15rem] lg:h-px lg:w-full" />
          <motion.div aria-hidden="true" style={{ scaleY: fill }} className="absolute left-[1.15rem] top-0 h-full w-px origin-top bg-mint shadow-[0_0_12px_rgba(0,245,160,0.8)] lg:hidden" />
          <motion.div aria-hidden="true" style={{ scaleX: fill }} className="absolute left-0 top-[1.15rem] hidden h-px w-full origin-left bg-mint shadow-[0_0_12px_rgba(0,245,160,0.8)] lg:block" />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {t.process.steps.map(([title, text], i) => (
              <Step key={title} i={i} title={title} text={text} progress={scrollYProgress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Step({ i, title, text, progress }: { i: number; title: string; text: string; progress: MotionValue<number> }) {
  const at = i / 4 + 0.05;
  const bg = useTransform(progress, [at - 0.05, at], ["#000000", "#00f5a0"]);
  const color = useTransform(progress, [at - 0.05, at], ["#00f5a0", "#001a10"]);
  const shadow = useTransform(progress, [at - 0.05, at], ["0 0 0 rgba(0,245,160,0)", "0 0 24px rgba(0,245,160,0.8)"]);
  return (
    <li className="relative pl-14 lg:pl-0 lg:pt-14">
      <motion.span
        style={{ backgroundColor: bg, color, boxShadow: shadow }}
        className="absolute left-0 top-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border border-mint font-display text-xs font-bold"
      >
        {i + 1}
      </motion.span>
      <Reveal delay={i * 0.1}>
        <h3 className="font-display text-2xl font-semibold">{title}</h3>
        <p className="mt-3 text-fg/70">{text}</p>
      </Reveal>
    </li>
  );
}

/* ───────────────────────── Guarantee ───────────────────────── */

function Guarantee({ t }: { t: Dict }) {
  return (
    <section id="guarantee" className="relative mx-auto max-w-6xl px-4 py-32 md:px-8 md:py-48">
      <Reveal>
        <div className="mb-10 flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-on-mint shadow-[0_0_40px_rgba(0,245,160,0.6)]">
            <ShieldCheck aria-hidden="true" size={28} />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-mint">{t.guarantee.eyebrow}</span>
        </div>
      </Reveal>
      <ScrollWords
        key={t.guarantee.statement}
        text={t.guarantee.statement}
        className="font-display text-[clamp(1.9rem,4.8vw,4.4rem)] font-semibold leading-[1.15] tracking-[-0.03em]"
      />
      <Reveal delay={0.1}>
        <p className="mt-10 max-w-xl text-lg text-fg/70">{t.guarantee.text}</p>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Contact + Footer ───────────────────────── */

function Contact({ t }: { t: Dict }) {
  const socials = [
    { icon: Instagram, label: "Instagram", handle: CONTACTS.instagramHandle, href: CONTACTS.instagram },
    { icon: Send, label: "Telegram", handle: CONTACTS.telegramHandle, href: CONTACTS.telegram },
  ];
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/5 py-28 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-10 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-mint/10 blur-[150px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 md:px-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.8rem)] font-bold leading-[1] tracking-[-0.04em]">
            <SplitWords key={t.contact.title1} text={t.contact.title1} className="block" />
            <SplitWords key={t.contact.title2} text={t.contact.title2} className="block neon-text" delay={0.12} />
          </h2>
          <Reveal delay={0.2}><p className="mt-8 max-w-md text-lg text-fg/70">{t.contact.text}</p></Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {socials.map(({ icon: Icon, label, handle, href }, i) => (
              <Reveal key={label} delay={0.25 + i * 0.08}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-20 cursor-pointer items-center gap-4 rounded-3xl border border-white/10 bg-surface/60 p-4 backdrop-blur-xl transition-colors duration-300 hover:border-mint/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint/10 text-mint transition-colors duration-300 group-hover:bg-mint group-hover:text-on-mint">
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block font-semibold">{handle}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" size={18} className="text-muted transition-transform duration-300 group-hover:rotate-45 group-hover:text-mint" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1}>
          <ContactForm f={t.contact.form} />
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ t }: { t: Dict }) {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-black/85 backdrop-blur">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 pt-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" aria-label="NOMU" className="inline-flex text-mint">
              <Logo className="h-12 w-auto drop-shadow-[0_0_12px_rgba(0,245,160,0.5)]" />
            </a>
            <p className="mt-5 max-w-xs text-sm text-fg/60">
              {t.hero.line1} {t.hero.line2} {t.hero.line3}.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid gap-1 text-sm">
              {t.nav.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-11 items-center text-fg/70 transition-colors duration-200 hover:text-mint">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="grid content-start gap-1 text-sm">
            <li>
              <a href={CONTACTS.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-fg/70 transition-colors duration-200 hover:text-mint">
                <Instagram size={16} aria-hidden="true" /> Instagram
              </a>
            </li>
            <li>
              <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-fg/70 transition-colors duration-200 hover:text-mint">
                <Send size={16} aria-hidden="true" /> Telegram
              </a>
            </li>
          </ul>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/5 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} NOMU. {t.footer}</p>
          <p>{CONTACTS.telegramHandle}</p>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function Landing() {
  const [lang, setLangState] = useState<Lang>("uz");
  const [ready, setReady] = useState(false);
  const t = content[lang];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nomu-lang");
      if (saved === "ru" || saved === "uz" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("nomu-lang", l); } catch {}
  }, []);

  const onReady = useCallback(() => setReady(true), []);

  return (
    <>
      <SmoothScroll />
      <Preloader onDone={onReady} />
      <HeroCanvas label={t.sceneLabel} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-on-mint">
        {t.skip}
      </a>
      <Navbar t={t} lang={lang} setLang={setLang} />
      <main id="main" className="relative z-10">
        <Hero t={t} ready={ready} />
        <Marquee words={t.marquee} />
        <Niches t={t} />
        <Services t={t} />
        <Process t={t} />
        <Guarantee t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
