"use client";

import { useEffect, useRef } from "react";

type Tile = { x: number; y: number; vx: number; vy: number; ch: string; tx?: number; ty?: number; word?: boolean };

const SIZE = 34;
const FORM_EVERY = 6000; // ms between words
const HOLD = 2600; // ms a word stays formed
const rand = (a: number, b: number) => a + Math.random() * (b - a);

// Site-wide background: letter tiles drift through space, now and then gather into a word, then scatter again.
export default function LetterField({ words, alphabet, rtl }: { words: string[]; alphabet: string; rtl: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const letters = Array.from(alphabet);
    const font = getComputedStyle(document.body).fontFamily;
    let w = 0, h = 0, tiles: Tile[] = [], raf = 0, last = performance.now(), nextForm = last + 2500, release = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(46, Math.round((w * h) / 26000));
      while (tiles.length < count)
        tiles.push({ x: rand(0, w), y: rand(0, h), vx: rand(-14, 14), vy: rand(-10, 10), ch: letters[Math.floor(rand(0, letters.length))] });
      tiles = tiles.slice(0, count);
    };

    // pull the tiles nearest a random spot into a row that spells a word
    const formWord = () => {
      const word = Array.from(words[Math.floor(rand(0, words.length))]);
      const gap = SIZE + 6;
      const cx = rand(w * 0.2, w * 0.8), cy = rand(h * 0.2, h * 0.8);
      const left = cx - (word.length * gap) / 2;
      const picked = [...tiles].sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy)).slice(0, word.length);
      picked.forEach((t, i) => {
        t.ch = word[i];
        t.tx = left + (rtl ? word.length - 1 - i : i) * gap;
        t.ty = cy;
        t.word = true;
      });
    };

    const scatter = () => {
      for (const t of tiles.filter((t) => t.word)) {
        t.word = false;
        t.tx = t.ty = undefined;
        t.vx = rand(-30, 30);
        t.vy = rand(-24, 24);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `700 18px ${font}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const t of tiles) {
        ctx.beginPath();
        ctx.roundRect(t.x - SIZE / 2, t.y - SIZE / 2, SIZE, SIZE, 9);
        ctx.fillStyle = t.word ? "rgb(20 126 130 / 0.16)" : "rgb(255 250 238 / 0.9)";
        ctx.fill();
        ctx.lineWidth = t.word ? 2 : 1.2;
        ctx.strokeStyle = t.word ? "rgb(20 126 130 / 0.75)" : "rgb(154 116 24 / 0.35)";
        ctx.stroke();
        ctx.fillStyle = t.word ? "#0d575c" : "rgb(15 44 46 / 0.55)";
        ctx.fillText(t.ch, t.x, t.y + 1);
      }
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (now > nextForm) {
        formWord();
        release = now + 1600 + HOLD;
        nextForm = now + FORM_EVERY;
      }
      if (release && now > release) {
        scatter();
        release = 0;
      }
      for (const t of tiles) {
        if (t.tx !== undefined && t.ty !== undefined) {
          // ease toward the word slot
          t.x += (t.tx - t.x) * Math.min(1, dt * 3.2);
          t.y += (t.ty - t.y) * Math.min(1, dt * 3.2);
        } else {
          t.x += t.vx * dt;
          t.y += t.vy * dt;
          // slow scattered tiles back down to a calm drift
          t.vx *= 1 - dt * 0.15;
          t.vy *= 1 - dt * 0.15;
          if (Math.hypot(t.vx, t.vy) < 8) { t.vx += rand(-4, 4) * dt; t.vy += rand(-4, 4) * dt; }
          // wrap around the edges
          if (t.x < -SIZE) t.x = w + SIZE; else if (t.x > w + SIZE) t.x = -SIZE;
          if (t.y < -SIZE) t.y = h + SIZE; else if (t.y > h + SIZE) t.y = -SIZE;
        }
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    resize();
    window.addEventListener("resize", resize);
    // reduced motion: a still scatter of tiles, no movement
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
    else raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [words, alphabet, rtl]);

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 size-full opacity-45" />;
}
