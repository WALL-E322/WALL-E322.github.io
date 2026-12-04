import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProjectGrid from "@/components/ProjectGrid";
import { localizedProjects } from "@/data/projects";
import { getDictionary, hasLocale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).projects.title } : {};
}

export default async function Projects({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <PageHeader title={t.projects.title} intro={t.projects.intro} accent="var(--color-k3)" index={lang === "fa" ? "۴" : "4"} />
      <section className="mx-auto max-w-6xl px-5">
        <ProjectGrid projects={localizedProjects(t)} t={t.projects} />
      </section>
    </>
  );
}
