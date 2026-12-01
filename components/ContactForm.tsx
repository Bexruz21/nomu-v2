"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import type { Dict } from "./content";
import { EASE } from "./motion";

type F = Dict["contact"]["form"];
type Errors = Partial<Record<"name" | "contact" | "message", string>>;

const field =
  "w-full rounded-2xl border bg-black/50 px-4 py-3.5 text-base text-fg placeholder:text-muted/60 transition-[border-color,box-shadow] duration-200 focus:border-mint focus:shadow-[0_0_0_4px_rgba(0,245,160,0.12)] focus:outline-none";

export default function ContactForm({ f }: { f: F }) {
  const [errors, setErrors] = useState<Errors>({});
  const [niche, setNiche] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function validate(data: FormData): Errors {
    const e: Errors = {};
    if (!String(data.get("name") || "").trim()) e.name = f.errName;
    const c = String(data.get("contact") || "").trim();
    if (!c) e.contact = f.errContact;
    else if (c.length < 5) e.contact = f.errContactShort;
    if (String(data.get("message") || "").trim().length < 10) e.message = f.errMessage;
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const e = validate(new FormData(form));
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    // TODO: подключить отправку (Telegram-бот / CRM). Сейчас — демо.
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface/60 p-6 backdrop-blur-2xl md:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-mint/15 blur-3xl" />
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="ok"
            role="status"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative py-10 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-mint text-on-mint shadow-[0_0_40px_rgba(0,245,160,0.6)]"
            >
              <Check aria-hidden="true" size={28} />
            </motion.div>
            <p className="font-display text-2xl">{f.okTitle}</p>
            <p className="mt-3 text-muted">{f.okText}</p>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={onSubmit} exit={{ opacity: 0, y: -10 }} className="relative space-y-5">
            {([
              ["name", f.name, f.namePh, "name"],
              ["contact", f.contact, f.contactPh, "tel"],
            ] as const).map(([name, label, ph, ac]) => (
              <div key={name}>
                <label htmlFor={name} className="mb-2 block text-sm font-medium">{label}</label>
                <input
                  id={name}
                  name={name}
                  type="text"
                  autoComplete={ac}
                  placeholder={ph}
                  aria-invalid={!!errors[name]}
                  aria-describedby={errors[name] ? `${name}-err` : undefined}
                  className={`${field} ${errors[name] ? "border-red-400" : "border-white/10"}`}
                />
                {errors[name] && <p id={`${name}-err`} className="mt-2 text-sm text-red-300">{errors[name]}</p>}
              </div>
            ))}

            <fieldset>
              <legend className="mb-2 block text-sm font-medium">{f.niche}</legend>
              <div className="flex flex-wrap gap-2">
                {f.niches.map((n, i) => (
                  <label
                    key={n}
                    className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm transition-colors duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-mint ${
                      niche === i ? "border-mint text-on-mint" : "border-white/10 text-fg/80 hover:border-white/30"
                    }`}
                  >
                    <input type="radio" name="niche" value={n} checked={niche === i} onChange={() => setNiche(i)} className="sr-only" />
                    {niche === i && (
                      <motion.span layoutId="niche-pill" className="absolute inset-0 -z-0 rounded-full bg-mint" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                    )}
                    <span className="relative">{n}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">{f.message}</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder={f.messagePh}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-err" : "message-help"}
                className={`${field} resize-none ${errors.message ? "border-red-400" : "border-white/10"}`}
              />
              {errors.message ? (
                <p id="message-err" className="mt-2 text-sm text-red-300">{errors.message}</p>
              ) : (
                <p id="message-help" className="mt-2 text-sm text-muted">{f.help}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group relative inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-mint px-7 py-4 font-semibold text-on-mint shadow-[0_0_30px_-6px_rgba(0,245,160,0.7)] transition-shadow duration-300 hover:shadow-[0_0_50px_-4px_rgba(0,245,160,0.9)] disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? (
                <><LoaderCircle aria-hidden="true" size={18} className="animate-spin" /> {f.sending}</>
              ) : (
                <>
                  {f.submit}
                  <ArrowRight aria-hidden="true" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
