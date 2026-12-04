"use client";

import { useEffect, useState } from "react";

// The Pol Vazhe mechanic: one valid letter change per step, from the first word to the last.
export default function WordBridge({ ladder, label }: { ladder: string[]; label: string }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // reduced motion: keep the first word still; the full ladder stays visible in the chips below
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % ladder.length), 1600);
    return () => clearInterval(id);
  }, [ladder.length]);

  const word = Array.from(ladder[step]);
  const prev = Array.from(ladder[(step - 1 + ladder.length) % ladder.length]);

  return (
    <figure className="glass p-5" aria-label={`${label}: ${ladder.join(" → ")}`}>
      <div className="flex justify-center gap-2" aria-hidden="true">
        {word.map((ch, i) => (
          <span
            key={`${step}-${i}`}
            className={`tile accept size-14 text-3xl sm:size-16 sm:text-4xl ${ch !== prev[i] && step > 0 ? "tile-active" : ""}`}
            style={{ animationDelay: `${(word.length - 1 - i) * 55}ms` }}
          >
            {ch}
          </span>
        ))}
      </div>
      <ol className="mt-4 flex flex-wrap justify-center gap-1.5 text-xs font-bold" aria-hidden="true">
        {ladder.map((w, i) => (
          <li key={w} className={`rounded-full border px-2.5 py-0.5 ${i === step ? "border-teal bg-teal/10 text-teal-dark" : "border-outline text-ink-muted"}`}>
            {w}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-center text-sm text-ink-mid">{label}</figcaption>
    </figure>
  );
}
