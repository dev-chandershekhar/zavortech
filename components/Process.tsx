import Section from "./Section";

const steps = [
  { n: "01", t: "Discover", d: "A short call to understand goals, constraints and timeline. You get a clear scope and estimate." },
  { n: "02", t: "Design & plan", d: "Wireframes, architecture and milestones agreed before a line of production code is written." },
  { n: "03", t: "Build", d: "Weekly demos, code in your repo, AI-assisted speed with senior review on every change." },
  { n: "04", t: "Launch & support", d: "Tested, documented release, then ongoing maintenance and improvements." },
];

export default function Process() {
  return (
    <Section tone="soft" eyebrow="How we work" title="Clear process, no surprises">
      <ol className="grid gap-6 md:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="glass rounded-2xl p-6">
            <p className="text-gradient text-3xl font-extrabold">{s.n}</p>
            <h3 className="mt-3 font-semibold">{s.t}</h3>
            <p className="mt-2 text-sm text-muted">{s.d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
