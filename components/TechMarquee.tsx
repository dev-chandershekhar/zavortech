const tech = ["React", "Next.js", "TypeScript", "Node.js", "Python", "React Native", "Tailwind CSS", "PostgreSQL", "MongoDB", "GraphQL", "Docker", "AWS", "Figma", "Laravel", "WordPress", "Vue.js"];

export default function TechMarquee() {
  const row = [...tech, ...tech];
  return (
    <section className="border-y border-line py-14">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Our technologies</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">The best tools for outstanding results</h2>
      </div>
      <div className="mt-10 overflow-hidden" aria-label="Technologies we work with">
        <div className="marquee gap-4">
          {row.map((t, i) => (
            <span key={i} className="glass whitespace-nowrap rounded-full px-5 py-2 text-sm text-fg/90">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
