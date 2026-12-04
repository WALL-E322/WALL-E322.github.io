"use client";

import { useLayoutEffect, useRef } from "react";

// Persian letters that never connect to the following letter.
const NON_JOINING = new Set("اآأإدذرزژوؤة");
const isArabic = (c: string) => /[؀-ۿ]/.test(c);
const joinsNext = (c: string) => isArabic(c) && !NON_JOINING.has(c);

// One string per letter. Zero-width joiners keep Persian letters in their connected shapes
// even though each letter sits in its own box.
export function glyphs(chars: string[]) {
  return chars.map((c, i) => {
    const prev = chars[i - 1];
    const next = chars[i + 1];
    const pre = isArabic(c) && prev && joinsNext(prev) ? "\u200d" : "";
    const post = joinsNext(c) && next && isArabic(next) ? "\u200d" : "";
    return pre + c + post;
  });
}

// A shuffled order of the slots, never the original order.
export function scramble(slots: number[]) {
  if (slots.length < 2) return slots;
  const out = [...slots];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  // a shuffle can land back on the original order; rotate by one so the word is always visibly mixed
  return out.every((v, i) => v === slots[i]) ? [...slots.slice(1), slots[0]] : out;
}

// The page title starts as a jumble of letters, then each letter slides into its place, like a solved Pol Vazhe step.
export default function ScrambleTitle({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // letters move only inside their own word, so a title that wraps onto two lines still works
    const words = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    const moves = words.flatMap((w) => {
      const spans = Array.from(w.children) as HTMLElement[];
      const x = spans.map((s) => s.offsetLeft);
      const order = scramble(spans.map((_, i) => i));
      return spans.map((s, i) => ({ s, dx: x[order[i]] - x[i] }));
    });

    moves.forEach(({ s, dx }) => {
      s.style.transition = "none";
      s.style.transform = `translateX(${dx}px)`;
      if (dx) s.style.color = "var(--color-teal)";
    });
    void root.offsetWidth; // commit the scrambled positions before animating back

    const timer = setTimeout(() => {
      moves.forEach(({ s }, k) => {
        s.style.transition = `transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${k * 45}ms, color 400ms ease ${k * 45 + 450}ms`;
        s.style.transform = "";
        s.style.color = "";
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span data-word className="inline-block whitespace-nowrap">
              {glyphs(Array.from(word)).map((g, i) => <span key={i} className="inline-block">{g}</span>)}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
