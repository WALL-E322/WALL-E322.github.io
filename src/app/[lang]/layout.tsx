import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Comic_Neue } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import LetterField from "@/components/LetterField";
import Nav from "@/components/Nav";
import { getDictionary, hasLocale, locales } from "@/i18n";
import "../globals.css";

const comicNeue = Comic_Neue({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-comic-neue" });
const vazirmatn = localFont({
  variable: "--font-vazirmatn",
  src: [
    { path: "../../fonts/Vazirmatn-Regular.ttf", weight: "400" },
    { path: "../../fonts/Vazirmatn-Medium.ttf", weight: "500" },
    { path: "../../fonts/Vazirmatn-Bold.ttf", weight: "700" },
  ],
});

export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export const dynamicParams = false;

// shortcut: localhost until the site is deployed; set NEXT_PUBLIC_SITE_URL then so social previews resolve
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: `%s · ${t.home.name}` },
    description: t.meta.description,
    openGraph: { title: t.meta.title, description: t.meta.description, images: "/art/og-image.jpg", locale: lang === "fa" ? "fa_IR" : "en_US", type: "website" },
    twitter: { card: "summary_large_image", images: "/art/og-image.jpg" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html suppressHydrationWarning lang={lang} dir={lang === "fa" ? "rtl" : "ltr"} className={`${comicNeue.variable} ${vazirmatn.variable} antialiased`}>
      <body className="min-h-screen pb-20 md:pb-0">
        {/* before React loads: returning visitors (or reduced motion) never see the intro overlay flash */}
        <Script id="intro-seen" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem("intro-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.introSeen=""}catch(e){}`}
        </Script>
        <LetterField words={t.bgWords} alphabet={t.bgAlphabet} rtl={lang === "fa"} />
        <Nav lang={lang} t={t.nav} />
        <main>{children}</main>
        <footer className="relative isolate mt-24 overflow-hidden bg-night-0 py-14 text-center text-sm text-surface-0/80">
          <div className="absolute inset-0 -z-10 bg-[url(/art/night.webp)] bg-cover bg-center opacity-40" />
          <div className="gold-rule mx-auto mb-6 max-w-xs" />
          <p>© {new Date().getFullYear()} {t.home.name} · {t.footer}</p>
        </footer>
      </body>
    </html>
  );
}
