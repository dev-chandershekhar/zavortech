import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import FinalCta from "@/components/FinalCta";
import Section from "@/components/Section";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Services | ZavorTech",
  description: "Web apps, mobile apps, APIs, AI features and white-label development for companies and agencies.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Engineering for every stage of your product."
        intro="From first prototype to scaled platform. Engage us for a project, a retainer or a dedicated team."
      />
      <Services />
      <Section tone="soft" eyebrow="Engagement models" title="Work with us your way">
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Fixed-scope project">Defined deliverables, timeline and quote. Best for launches and well-scoped builds.</Card>
          <Card title="Dedicated team">Developers and a lead embedded with you, billed monthly. Best for ongoing product work.</Card>
          <Card title="Agency white-label">We work under your brand on client projects, with NDAs and overflow capacity on demand.</Card>
        </div>
      </Section>
      <Process />
      <FinalCta />
    </>
  );
}
