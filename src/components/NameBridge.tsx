"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { glyphs } from "./ScrambleTitle";

type Mark = "add" | "del" | "move";
type Tok = { id: number; ch: string; mark?: Mark };

const STEP_MS = 950;
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

// Indices of the letters of each word (spaces never move).
const wordsOf = (toks: Tok[]) =>
  toks.reduce<number[][]>((ws, t, i) => (t.ch === " " ? ws.push([]) : ws[ws.length - 1].push(i), ws), [[]]);

// Build a Pol Vazhe-style solution path that ends on `text`: walk backwards from the name with random
// moves, then play the steps forwards. Undoing "remove a letter" is an add; undoing "insert a stray letter" is a delete.
export function buildPath(text: string, alphabet: string): Tok[][] {
  let cur: Tok[] = Array.from(text).map((ch, id) => ({ id, ch }));
  let nextId = cur.length;
  const states = [cur];
  const ops: Mark[] = ["move", "add", "move", "del", "move"];
  const changed: number[] = [];

  for (const op of ops) {
    const word = pick(wordsOf(cur).filter((w) => w.length >= 2));
    if (!word) break;
    const next = [...cur];
    if (op === "move") {
      const from = pick(word);
      const to = pick(word.filter((i) => i !== from));
      const [t] = next.splice(from, 1);
      next.splice(to, 0, t);
      changed.push(t.id);
    } else if (op === "add") {
      changed.push(next.splice(pick(word), 1)[0].id);
    } else {
      const t = { id: nextId++, ch: pick(Array.from(alphabet)) };
      next.splice(pick(word), 0, t);
      changed.push(t.id);
    }
    states.push((cur = next));
  }

  // forwards: from the most scrambled state back to the real name
  const frames: Tok[][] = [states[states.length - 1]];
  for (let k = states.length - 1; k > 0; k--) {
    const op = ops[k - 1];
    const id = changed[k - 1];
    if (op === "del") {
      frames.push(states[k].map((t) => (t.id === id ? { ...t, mark: "del" } : t)));
      frames.push(states[k - 1]);
    } else {
      frames.push(states[k - 1].map((t) => (t.id === id ? { ...t, mark: op } : t)));
    }
  }
  frames.push(states[0]);
  return frames;
}

const markClass: Record<Mark, string> = {
  add: "accept text-teal",
  move: "text-teal",
  del: "vanish text-k3 line-through",
};

// The home-page name solves itself like a Pol Vazhe level: one move, add or delete per step.
export default function NameBridge({ text, alphabet }: { text: string; alphabet: string }) {
  const [path, setPath] = useState<{ frames: Tok[][]; step: number } | null>(null);
  const box = useRef<HTMLSpanElement>(null);
  const rects = useRef(new Map<string, DOMRect>());

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames = buildPath(text, alphabet);
    setPath({ frames, step: 0 }); // eslint-disable-line react-hooks/set-state-in-effect -- random path is browser-only
    let timer: ReturnType<typeof setInterval>;
    const run = () => {
      timer = setInterval(() => {
        setPath((p) => (p && p.step < p.frames.length - 1 ? { ...p, step: p.step + 1 } : p));
      }, STEP_MS);
    };
    // wait for the intro film when it is playing; otherwise start after a short beat
    const introPlaying = document.getElementById("intro") && !sessionStorage.getItem("intro-seen");
    const onIntro = () => setTimeout(run, 500);
    let delay: ReturnType<typeof setTimeout> | undefined;
    if (introPlaying) window.addEventListener("intro-done", onIntro, { once: true });
    else delay = setTimeout(run, 700);
    return () => {
      clearInterval(timer);
      clearTimeout(delay);
      window.removeEventListener("intro-done", onIntro);
    };
  }, [text, alphabet]);

  // FLIP: slide every letter from where it was in the previous step to its new place
  useLayoutEffect(() => {
    const spans = box.current?.querySelectorAll<HTMLElement>("[data-id]") ?? [];
    const next = new Map<string, DOMRect>();
    spans.forEach((s) => next.set(s.dataset.id!, s.getBoundingClientRect()));
    spans.forEach((s) => {
      const before = rects.current.get(s.dataset.id!);
      const after = next.get(s.dataset.id!)!;
      if (!before) return;
      const dx = before.left - after.left;
      const dy = before.top - after.top;
      if (!dx && !dy) return;
      s.style.transition = "none";
      s.style.transform = `translate(${dx}px, ${dy}px)`;
      void s.offsetWidth;
      s.style.transition = "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)";
      s.style.transform = "";
    });
    rects.current = next;
  }, [path]);

  const toks: Tok[] = path ? path.frames[path.step] : Array.from(text).map((ch, id) => ({ id, ch }));
  const words = wordsOf(toks).map((w) => w.map((i) => toks[i]));

  return (
    <span>
      <span className="sr-only">{text}</span>
      <span ref={box} aria-hidden="true" className="select-none">
        {words.map((w, wi) => {
          const shapes = glyphs(w.map((t) => t.ch));
          return (
            <span key={wi}>
              {wi > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {w.map((t, i) => (
                  <span key={t.id} data-id={t.id} className={`inline-block transition-colors duration-300 ${t.mark ? markClass[t.mark] : ""}`}>
                    {shapes[i]}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
