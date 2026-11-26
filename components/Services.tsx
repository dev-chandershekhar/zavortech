import Link from "next/link";
import Section from "./Section";
import { BOOKING_URL } from "@/lib";

export const services = [
  { t: "Web Applications", d: "Dashboards, portals and SaaS products built on React and Next.js with clean, maintainable architecture.", featured: true },
  { t: "Mobile Apps", d: "Cross-platform iOS and Android apps with a native feel and a shared codebase." },
  { t: "APIs & Integrations", d: "Backend services, third-party integrations and data pipelines that hold up under load." },
  { t: "AI Features", d: "Assistants, search, automation and document workflows, with guardrails and human review." },
  { t: "Websites & E-commerce", d: "Marketing sites, landing pages and web stores that are fast and easy to manage." },
  { t: "Cloud & DevOps", d: "CI/CD, infrastructure, monitoring and security hardening on AWS and modern platforms." },
];

export default function Services({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <Section
      center
      eyebrow="What we build"
      title="Our most popular services"
      intro="Tailored solutions for every business need, powered by senior engineers and AI-assisted delivery."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <div key={s.t} className="glass card-neon relative flex flex-col rounded-2xl p-6">
            {s.featured && (
              <span className="absolute right-4 top-4 rounded-full bg-alt/20 px-3 py-1 text-[11px] font-semibold text-alt">
                MOST POPULAR
              </span>
            )}
            <h3 className="text-lg font-semibold">{s.t}</h3>
            <p className="mt-2 flex-1 text-sm text-muted">{s.d}</p>
            <div className="mt-6 flex items-center justify-between text-sm">
              <Link href="/services" className="text-muted hover:text-fg">View details</Link>
              <Link href={BOOKING_URL} className="font-semibold text-accent hover:underline">Get a quote</Link>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
