import Image from "next/image";
import NameBridge from "@/components/NameBridge";
import Link from "next/link";
import { notFound } from "next/navigation";
import WordBridge from "@/components/WordBridge";
import PlayGame from "@/components/PlayGame";
import Intro from "@/components/Intro";
import { projects } from "@/data/site";
import ProjectGrid from "@/components/ProjectGrid";
import { localizedProjects } from "@/data/projects";
import { getDictionary, hasLocale, localePath } from "@/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Intro skip={t.home.skip} />
      <section className="relative isolate overflow-hidden">
        <Image src="/art/hero-wide.webp" alt="" fill priority sizes="100vw" className="drift -z-10 hidden object-cover xl:block" />
        <Image src="/art/hero-wide-16x9.webp" alt="" fill priority sizes="100vw" className="drift -z-10 hidden object-cover md:block xl:hidden" />
        <Image src="/art/hero-mobile.webp" alt="" fill priority sizes="100vw" className="drift -z-10 object-cover object-top md:hidden" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-bg via-bg/40 to-transparent" />

        <div className="mx-auto grid min-h-[86vh] max-w-6xl items-end gap-8 px-5 pb-14 pt-40 md:grid-cols-[1.3fr_1fr] md:items-center md:pt-20">
          <div className="glass enter p-7 sm:p-9">
            <p className="chip mb-4 text-teal-dark">{t.home.eyebrow}</p>
            <h1 className="text-5xl font-bold sm:text-6xl"><NameBridge text={t.home.name} alphabet={lang === "fa" ? "بپتسشکگلمنهرز" : "abeklnorstu"} /></h1>
            <p className="mt-5 text-lg text-ink-mid">{t.home.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={localePath(lang, "/projects")} className="btn btn-primary">{t.home.ctaProjects}</Link>
              <Link href={localePath(lang, "/contact")} className="btn btn-secondary bg-surface-0/70">{t.home.ctaContact}</Link>
            </div>
          </div>
          <div className="enter mx-auto flex w-full max-w-sm flex-col gap-4 md:me-0" style={{ animationDelay: "180ms" }}>
            <WordBridge ladder={t.home.ladder} label={t.home.bridgeLabel} />
            <PlayGame src={projects[0].demo!} label={t.home.play} title={t.projects.demoTitle} close={t.projects.close} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.home.stats.map((s) => (
            <div key={s.label} className="card reveal p-5 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-bold text-teal">{s.value}</dd>
              <dd className="mt-1 text-sm text-ink-mid">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold">{t.home.featured}</h2>
          <Link href={localePath(lang, "/projects")} className="font-bold text-teal hover:underline">{t.home.allProjects}</Link>
        </div>
        <ProjectGrid projects={localizedProjects(t).slice(0, 3)} t={t.projects} />
      </section>
    </>
  );
}
