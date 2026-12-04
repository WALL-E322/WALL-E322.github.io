"use client";

import { useEffect, useRef, useState } from "react";

// also read by the early script in the root layout
const KEY = "intro-seen";

// Full-screen opening film, once per browser session; it fades into the hero when it ends or is skipped.
export default function Intro({ skip }: { skip: string }) {
  const [state, setState] = useState<"playing" | "fading" | "done">("playing");
  const video = useRef<HTMLVideoElement>(null);

  const finish = () => {
    sessionStorage.setItem(KEY, "1");
    window.dispatchEvent(new Event("intro-done"));
    setState((s) => (s === "playing" ? "fading" : s));
  };

  useEffect(() => {
    if (sessionStorage.getItem(KEY) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("done"); // eslint-disable-line react-hooks/set-state-in-effect -- browser-only check, runs once
      return;
    }
    // if autoplay is blocked (e.g. iPhone low-power mode), go straight to the site
    video.current?.play().catch(finish);
    const safety = setTimeout(finish, 9000);
    return () => clearTimeout(safety);
  }, []);

  if (state === "done") return null;

  return (
    <div
      id="intro"
      onTransitionEnd={() => state === "fading" && setState("done")}
      className={`fixed inset-0 z-50 bg-night-0 transition-opacity duration-700 ${state === "fading" ? "pointer-events-none opacity-0" : ""}`}
    >
      <video
        ref={video}
        muted
        playsInline
        preload="auto"
        poster="/video/intro-poster.jpg"
        onEnded={finish}
        onError={finish}
        className={`size-full object-cover transition-transform duration-700 ${state === "fading" ? "scale-110" : ""}`}
      >
        <source src="/video/intro.webm" type="video/webm" />
        <source src="/video/intro.mp4" type="video/mp4" />
      </video>
      <button type="button" onClick={finish} className="btn absolute bottom-6 end-5 border border-gold/60 bg-night-0/60 text-surface-0 backdrop-blur hover:bg-night-0/80">
        {skip} ⏭
      </button>
    </div>
  );
}
