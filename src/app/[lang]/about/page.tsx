import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Icon from "@/components/Icons";
import JourneyPath from "@/components/JourneyPath";
import PageHeader from "@/components/PageHeader";
import { contact } from "@/data/site";
import { getDictionary, hasLocale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).about.title } : {};
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).about;

  return (
    <>
      <PageHeader title={t.title} accent="var(--color-k2)" index={lang === "fa" ? "۲" : "2"} />

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-5 md:grid-cols-[280px_1fr]">
        <div className="card reveal mx-auto w-full max-w-xs overflow-hidden p-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border-2 border-gold/60">
            <Image src="/art/portrait.webp" alt={t.portraitAlt} fill sizes="280px" className="object-cover" priority />
          </div>
        </div>
        <div className="space-y-5 text-lg">
          {t.intro.map((p) => <p key={p}>{p}</p>)}
          <a href={contact.cv} download className="btn btn-primary"><Icon name="download" />{t.cv}</a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <h2 className="mb-8 text-3xl font-bold">{t.journeyTitle}</h2>
        <JourneyPath steps={t.journey} lang={lang} walk={t.walk} />
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-20 md:grid-cols-2">
        <div className="card reveal p-7">
          <h2 className="mb-5 text-2xl font-bold">{t.interestsTitle}</h2>
          <ul className="space-y-3">
            {t.interests.map((x) => (
              <li key={x} className="flex gap-3"><span className="mt-2 size-2 shrink-0 rotate-45 bg-teal" aria-hidden="true" />{x}</li>
            ))}
          </ul>
        </div>
        <div className="card reveal p-7">
          <h2 className="mb-5 text-2xl font-bold">{t.educationTitle}</h2>
          <ul className="space-y-4">
            {t.education.map((e) => (
              <li key={e.title}>
                <p className="font-bold">{e.title}</p>
                <p className="text-sm text-ink-muted">{e.org}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
