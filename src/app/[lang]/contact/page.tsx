import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Icon, { type IconName } from "@/components/Icons";
import PageHeader from "@/components/PageHeader";
import { contact } from "@/data/site";
import { getDictionary, hasLocale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).contact.title } : {};
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.contact;

  const channels: { icon: IconName; label: string; value: string; href: string }[] = [
    { icon: "email", label: t.email, value: contact.email, href: `mailto:${contact.email}` },
    { icon: "phone", label: t.phone, value: contact.phoneDisplay, href: `tel:${contact.phone}` },
    { icon: "telegram", label: t.telegram, value: `@${contact.telegram}`, href: `https://t.me/${contact.telegram}` },
    { icon: "linkedin", label: t.linkedin, value: "omid-omidian", href: contact.linkedin },
    { icon: "github", label: t.github, value: "WALL-E322", href: contact.github },
  ];

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} accent="var(--color-k7)" index={lang === "fa" ? "۵" : "5"} />
      <section className="mx-auto grid max-w-6xl items-start gap-8 px-5 md:grid-cols-[1fr_300px]">
        <ul className="grid gap-4 sm:grid-cols-2">
          {channels.map((c) => (
            <li key={c.icon} className="reveal">
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="card group flex items-center gap-4 p-5 transition duration-150 hover:-translate-y-1 hover:border-gold"
              >
                <span className="tile size-12 text-teal group-hover:border-teal"><Icon name={c.icon} className="size-6" /></span>
                <span className="min-w-0">
                  <span className="block text-sm text-ink-muted">{c.label}</span>
                  <span className="block truncate font-bold" dir="ltr">{c.value}</span>
                </span>
              </a>
            </li>
          ))}
          <li className="reveal">
            <a href={contact.cv} download className="card group flex items-center gap-4 p-5 transition duration-150 hover:-translate-y-1 hover:border-gold">
              <span className="tile tile-active size-12"><Icon name="download" className="size-6" /></span>
              <span className="font-bold">{t.cv}</span>
            </a>
          </li>
        </ul>

        {/* the "seal": portrait framed in night colors */}
        <aside className="reveal overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-b from-night-2 via-night-1 to-night-0 p-6 text-center text-surface-0 shadow-[var(--shadow-elevated)]">
          <div className="relative mx-auto size-56">
            <Image src="/art/seal.webp" alt="" fill sizes="224px" className="drop-shadow-[0_0_24px_rgb(62_234_223/0.35)]" />
            <div className="absolute inset-[22%] overflow-hidden rounded-full border-4 border-gold">
              <Image src="/art/portrait-square.webp" alt={d.about.portraitAlt} fill sizes="128px" className="object-cover" />
            </div>
          </div>
          <p className="mt-5 text-xl font-bold">{d.home.name}</p>
          <p className="text-gold">{d.home.eyebrow}</p>
          <div className="gold-rule my-4" />
          <p className="text-sm text-surface-0/80">{t.location}</p>
        </aside>
      </section>
    </>
  );
}
