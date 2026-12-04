import Image from "next/image";
import ScrambleTitle from "@/components/ScrambleTitle";

// Title band shared by the inner pages; the accent comes from the seven-khan palette.
export default function PageHeader({ title, intro, accent, index }: { title: string; intro?: string; accent: string; index: string }) {
  return (
    <header className="enter relative isolate mx-auto max-w-6xl px-5 pb-8 pt-14">
      {/* corner ornament sits at the end corner; the art is a top-left piece, so mirror it in LTR */}
      <Image src="/art/ornament-corner.webp" alt="" width={320} height={313} className="pointer-events-none absolute end-5 top-4 -z-10 w-24 -scale-x-100 opacity-80 sm:w-32 rtl:scale-x-100" />
      <div className="flex items-center gap-4">
        <span className="tile size-12 text-xl" style={{ color: accent, borderColor: accent }}>{index}</span>
        <h1 className="text-4xl font-bold sm:text-5xl"><ScrambleTitle text={title} /></h1>
      </div>
      <Image src="/art/ornament-divider.webp" alt="" width={900} height={293} className="mt-4 h-10 w-auto" />
      {intro && <p className="mt-6 max-w-2xl text-lg text-ink-mid">{intro}</p>}
    </header>
  );
}
