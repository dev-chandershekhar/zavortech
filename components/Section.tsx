export default function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "plain",
  center = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  tone?: "plain" | "soft";
  center?: boolean;
}) {
  return (
    <section id={id} className={tone === "soft" ? "border-y border-line bg-accent-soft/40" : ""}>
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
          )}
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
          {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
