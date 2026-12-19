"use client";

import { useState } from "react";
import { HOY_NO_PUEDO, HOY_NO_PUEDO_ORDER, type HoyNoPuedoReason } from "@/lib/hoyNoPuedo";

export function HoyNoPuedoPicker() {
  const [picked, setPicked] = useState<HoyNoPuedoReason | null>(null);
  const plan = picked ? HOY_NO_PUEDO[picked] : null;

  return (
    <>
      <fieldset className="flex flex-col gap-2.5">
        <legend className="sr-only">¿Qué te pasa hoy?</legend>
        {HOY_NO_PUEDO_ORDER.map((key) => {
          const active = picked === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => setPicked(key)}
              className={`min-h-[60px] rounded-[var(--radius-tile)] border-[1.5px] px-[18px] text-left text-base font-semibold transition-colors ${active ? "border-lime bg-lime/10" : "border-line bg-surface hover:border-line-strong"}`}
            >
              {HOY_NO_PUEDO[key].label}
            </button>
          );
        })}
      </fieldset>

      <section aria-live="polite" className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-5">
        <span className="text-[11px] font-semibold tracking-[1.2px] text-lime">TU PLAN PARA HOY</span>
        {plan ? (
          <>
            <h2 className="font-display text-xl font-semibold">{plan.title}</h2>
            <p className="text-sm leading-relaxed text-ink-soft">{plan.body}</p>
          </>
        ) : (
          <p className="text-sm text-muted">Elige una opción y te propongo una alternativa.</p>
        )}
      </section>
    </>
  );
}
