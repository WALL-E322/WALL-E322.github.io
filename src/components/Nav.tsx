"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, type Locale } from "@/i18n";
import type { Dict } from "@/i18n/en";

const pages = [
  { path: "/", key: "home" },
  { path: "/about", key: "about" },
  { path: "/skills", key: "skills" },
  { path: "/projects", key: "projects" },
  { path: "/contact", key: "contact" },
] as const;

export default function Nav({ lang, t }: { lang: Locale; t: Dict["nav"] }) {
  const pathname = usePathname();
  // The page path without the /fa prefix, so the language switch keeps you on the same page.
  const current = lang === "fa" ? pathname.replace(/^\/fa/, "") || "/" : pathname;
  const other: Locale = lang === "fa" ? "en" : "fa";

  const links = pages.map(({ path, key }) => {
    const active = current === path;
    return (
      <Link
        key={key}
        href={localePath(lang, path)}
        aria-current={active ? "page" : undefined}
        className={`rounded-full px-3 py-2 font-bold transition md:px-5 md:text-lg ${active ? "bg-teal text-white" : "text-ink-mid hover:text-teal"}`}
      >
        {t[key]}
      </Link>
    );
  });

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-outline bg-bg/85 backdrop-blur">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-3">
          <nav aria-label={t.menu} className="col-start-2 hidden items-center gap-2 md:flex">{links}</nav>
          <Link href={localePath(other, current)} hrefLang={other} className="chip col-start-3 justify-self-end hover:border-teal hover:text-teal">
            {t.switchLang}
          </Link>
        </div>
      </header>
      {/* Mobile: bottom tab bar, like the game */}
      <nav
        aria-label={t.menu}
        className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-outline bg-surface-0/95 px-1 pt-2 text-sm backdrop-blur md:hidden"
        style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      >
        {links}
      </nav>
    </>
  );
}
