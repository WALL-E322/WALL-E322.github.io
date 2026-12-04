"use client";

import { useRef } from "react";
import GameFrame from "./GameFrame";

export default function PlayGame({ src, label, title, close }: { src: string; label: string; title: string; close: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className="btn btn-primary glow w-full justify-center text-lg">
        <span aria-hidden="true">▶</span> {label}
      </button>
      <dialog
        ref={dialog}
        // a click on the backdrop lands on the dialog element itself
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        aria-label={title}
        className="m-auto w-full max-w-5xl overflow-hidden bg-night-0 p-0 max-sm:h-[100dvh] max-sm:max-w-none sm:rounded-[var(--radius-modal)] sm:border sm:border-gold/60"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 text-surface-0">
          <h2 className="text-lg font-bold">{title}</h2>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className="tile size-11 text-xl hover:text-teal" aria-label={close}>✕</button>
        </div>
        <GameFrame src={src} title={title} />
      </dialog>
    </>
  );
}
