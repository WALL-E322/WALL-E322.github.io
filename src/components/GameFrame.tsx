// The Pol Vazhe web demo in its night frame; shared by the home "play" dialog and the project modal.
export default function GameFrame({ src, title }: { src: string; title: string }) {
  return (
    <section aria-label={title} className="bg-night-0 p-2 sm:p-4">
      <div className="overflow-hidden rounded-[var(--radius-tile)] border-2 border-gold/70 shadow-[0_0_24px_rgb(62_234_223/0.25)]">
        <iframe src={src} title={title} className="block h-[calc(100dvh-8rem)] w-full bg-bg sm:h-[640px]" loading="lazy" allow="fullscreen" />
      </div>
    </section>
  );
}
