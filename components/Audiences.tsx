import Button from "./Button";
import { BOOKING_URL } from "@/lib";

const tracks = [
  {
    tag: "For companies",
    title: "Your product team, without the hiring delay",
    points: [
      "Custom web and mobile products, internal tools and customer portals",
      "Integrations, APIs and data pipelines that connect your stack",
      "AI features added where they earn their keep",
      "Maintenance and support after launch",
    ],
  },
  {
    tag: "For agencies",
    title: "A white-label dev team behind your brand",
    points: [
      "Design-to-code for client sites, apps and campaigns",
      "Overflow capacity that scales up and down with your pipeline",
      "NDA-first, your brand on every deliverable and call",
      "Predictable pricing so you can quote with confidence",
    ],
  },
];

export default function Audiences() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-6 md:grid-cols-2">
        {tracks.map((t) => (
          <div key={t.tag} className="glass card-neon rounded-2xl p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-alt">{t.tag}</p>
            <h2 className="mt-3 text-2xl font-bold">{t.title}</h2>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              {t.points.map((p) => (
                <li key={p} className="flex gap-3"><span className="text-accent">▹</span>{p}</li>
              ))}
            </ul>
            <div className="mt-8"><Button href={BOOKING_URL} variant="secondary">Talk to us</Button></div>
          </div>
        ))}
      </div>
    </section>
  );
}
