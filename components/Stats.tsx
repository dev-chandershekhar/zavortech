const stats = [
  { v: "Senior", l: "engineers on every project" },
  { v: "Weekly", l: "demos and progress updates" },
  { v: "100%", l: "code ownership stays with you" },
  { v: "NDA", l: "first, white-label ready" },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="glass rounded-2xl p-6">
            <p className="text-gradient text-4xl font-extrabold">{s.v}</p>
            <p className="mt-2 text-sm text-muted">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
