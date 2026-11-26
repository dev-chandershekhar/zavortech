export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>
      </div>
    </section>
  );
}
