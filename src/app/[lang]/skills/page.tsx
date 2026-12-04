import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { skillIcons } from "@/data/site";
import { getDictionary, hasLocale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/skills">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).skills.title } : {};
}

export default async function Skills({ params }: PageProps<"/[lang]/skills">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).skills;

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} accent="var(--color-k4)" index={lang === "fa" ? "۳" : "3"} />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.groups.map((g) => (
          <article key={g.id} className="card reveal p-6 transition duration-150 hover:-translate-y-1 hover:border-gold">
            <div className="mb-5 flex items-center gap-3">
              <Image src={skillIcons[g.id]} alt="" width={48} height={48} unoptimized />
              <h2 className="text-xl font-bold">{g.name}</h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => <li key={s} className="tile px-3 py-1.5 text-sm">{s}</li>)}
            </ul>
          </article>
        ))}
      </section>
    </>
  );
}
