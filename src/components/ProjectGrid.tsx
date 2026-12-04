"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import GameFrame from "./GameFrame";
import Icon from "./Icons";
import type { ProjectMeta } from "@/data/site";
import type { Dict } from "@/i18n/en";

export type Project = ProjectMeta & Dict["projects"]["items"][string];

export default function ProjectGrid({ projects, t }: { projects: Project[]; t: Dict["projects"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Project | null>(null);

  const show = (p: Project) => {
    setOpen(p);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug} className="reveal">
            <button
              type="button"
              onClick={() => show(p)}
              className="card group flex h-full w-full flex-col overflow-hidden text-start transition duration-150 hover:-translate-y-1 hover:border-gold hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-outline">
                <Image src={p.cover} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: p.accent }} />
                {p.demo && (
                  <span className="btn-primary absolute bottom-3 start-3 rounded-full px-3 py-1 text-xs font-bold shadow-[var(--shadow-glow)]">▶ {t.play}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>{p.client}</span>
                  <span>{p.period}</span>
                </div>
                <h3 className="text-xl font-bold group-hover:text-teal">{p.title}</h3>
                <p className="text-sm text-ink-mid">{p.summary}</p>
                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
                  {p.privateCode && (
                    <span className="chip inline-flex items-center gap-1 text-[11px] text-ink-mid"><Icon name="lock" className="size-3" />{t.privateCode}</span>
                  )}
                  {p.stack.slice(0, 3).map((s) => <span key={s} className="chip text-[11px]" dir="ltr">{s}</span>)}
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        // a click on the backdrop lands on the dialog element itself
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        aria-labelledby="project-title"
        className={`m-auto max-h-[100dvh] w-full overflow-hidden bg-surface-0 p-0 text-ink shadow-[var(--shadow-elevated)] backdrop:bg-transparent max-sm:mb-0 max-sm:max-w-none max-sm:rounded-b-none sm:max-h-[90dvh] sm:rounded-[var(--radius-modal)] sm:border sm:border-outline ${open?.demo ? "max-w-5xl max-sm:h-[100dvh] max-sm:rounded-none" : "max-w-3xl rounded-t-[var(--radius-modal)]"}`}
      >
        {open && (
          <div className="flex max-h-[inherit] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-outline px-6 py-4" style={{ borderTop: `6px solid ${open.accent}` }}>
              <div>
                <p className="text-xs text-ink-muted">{open.client} · {open.period}</p>
                <h2 id="project-title" className="text-2xl font-bold">{open.title}</h2>
              </div>
              <button type="button" autoFocus onClick={() => dialog.current?.close()} className="tile size-11 text-xl hover:text-teal" aria-label={t.close}>
                ✕
              </button>
            </div>

            <div className="overflow-y-auto">
              {open.demo ? (
                <GameFrame src={open.demo} title={t.demoTitle} />
              ) : (
                <div className="relative aspect-[21/9] w-full">
                  <Image src={open.cover} alt="" fill sizes="768px" className="object-cover" />
                </div>
              )}

              <div className="grid gap-8 p-6 md:grid-cols-[1fr_220px]">
                <div className="space-y-6">
                  <p className="text-lg">{open.summary}</p>
                  <section>
                    <h3 className="mb-2 text-sm font-bold text-gold-deep">{t.problem}</h3>
                    <p className="text-ink-mid">{open.problem}</p>
                  </section>
                  <section>
                    <h3 className="mb-2 text-sm font-bold text-gold-deep">{t.built}</h3>
                    <ul className="space-y-2">
                      {open.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span className="mt-2 size-2 shrink-0 rotate-45 bg-teal" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
                <aside className="space-y-6">
                  <section>
                    <h3 className="mb-2 text-sm font-bold text-gold-deep">{t.stack}</h3>
                    <div className="flex flex-wrap gap-1.5">{open.stack.map((s) => <span key={s} className="chip" dir="ltr">{s}</span>)}</div>
                  </section>
                  <section>
                    <h3 className="mb-2 text-sm font-bold text-gold-deep">{t.links}</h3>
                    <ul className="space-y-2">
                      {open.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-teal hover:underline" dir="ltr">
                            {l.label} <Icon name="external" className="size-4" />
                          </a>
                        </li>
                      ))}
                      {open.privateCode && (
                        <li className="inline-flex items-center gap-1.5 text-sm text-ink-muted"><Icon name="lock" className="size-4" />{t.privateCode}</li>
                      )}
                    </ul>
                  </section>
                </aside>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
