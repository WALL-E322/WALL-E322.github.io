"use client";

import { useEffect, useState } from "react";

type Step = { period: string; title: string; text: string };

// one seven-khaan colour per step
const ACCENTS = ["k1", "k2", "k3", "k4", "k5", "k6", "k7"].map((k) => `var(--color-${k})`);
const REVEAL_MS = 420;
const tint = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, white)`;

// "My path" on About: pick a step in the side bar and the path is walked to it, one step at a time.
export default function JourneyPath({ steps, lang, walk }: { steps: Step[]; lang: string; walk: string }) {
  const [target, setTarget] = useState(0);
  const [shown, setShown] = useState(1);
  const num = (i: number) => (lang === "fa" ? (i + 1).toLocaleString("fa-IR") : String(i + 1));

  // reveal the steps up to the selected one, one after another
  useEffect(() => {
    if (shown >= target + 1) return;
    const id = setTimeout(() => setShown((s) => s + 1), REVEAL_MS);
    return () => clearTimeout(id);
  }, [shown, target]);

  const select = (i: number) => setTarget(i);
  const walkAll = () => {
    setShown(1);
    setTarget(steps.length - 1);
  };

  return (
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="card min-w-0 p-3 md:sticky md:top-24">
        <ol className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
          {steps.map((s, i) => {
            const c = ACCENTS[i % ACCENTS.length];
            const active = i === target;
            return (
              <li key={s.title} className="shrink-0">
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-pressed={active}
                  className="flex w-full items-center gap-3 rounded-[18px] border-2 p-2 text-start transition duration-200 hover:-translate-y-0.5"
                  style={{ borderColor: active ? c : "transparent", background: active ? tint(c, 14) : undefined }}
                >
                  <span className="tile size-9 shrink-0 text-sm text-white" style={{ background: c, borderColor: c }}>{num(i)}</span>
                  <span className="min-w-0 max-md:hidden">
                    <span className="block text-xs font-bold" style={{ color: c }}>{s.period}</span>
                    <span className="block truncate text-sm font-bold">{s.title.split(" · ")[0]}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <button type="button" onClick={walkAll} className="btn btn-primary glow mt-3 w-full justify-center">{walk}</button>
      </aside>

      <ol className="relative min-w-0 space-y-4 ps-10" aria-live="polite">
        {/* the path itself: a gold-to-teal line that grows as steps are revealed */}
        <span
          aria-hidden="true"
          className="absolute start-[1.05rem] top-2 w-1 rounded-full bg-gradient-to-b from-gold via-amber to-teal transition-[height] duration-500"
          style={{ height: `calc(${(shown / steps.length) * 100}% - 1rem)` }}
        />
        {steps.slice(0, shown).map((s, i) => {
          const c = ACCENTS[i % ACCENTS.length];
          const active = i === target;
          return (
            <li key={s.title} className="step-in relative">
              <span
                className="tile accept absolute -start-10 top-3 size-9 text-sm text-white"
                style={{ background: c, borderColor: c, boxShadow: active ? `0 0 0 4px ${tint(c, 30)}, 0 6px 18px ${tint(c, 60)}` : undefined }}
              >
                {num(i)}
              </span>
              <button
                type="button"
                onClick={() => select(i)}
                className="block w-full rounded-[var(--radius-card)] border-2 p-5 text-start transition-all duration-300"
                style={{
                  borderColor: active ? c : tint(c, 35),
                  background: active ? `linear-gradient(135deg, ${tint(c, 22)}, #fffcf4 70%)` : "#fffcf4",
                  boxShadow: active ? `0 12px 32px ${tint(c, 45)}` : "var(--shadow-card)",
                }}
              >
                <span className="block text-sm font-bold" style={{ color: c }}>{s.period}</span>
                <span className={`block font-bold ${active ? "text-2xl" : "text-lg"}`}>{s.title}</span>
                {active && <span className="step-in mt-2 block text-ink-mid">{s.text}</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
