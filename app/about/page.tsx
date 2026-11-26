import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import Card from "@/components/Card";
import TechMarquee from "@/components/TechMarquee";
import FinalCta from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "About Us | ZavorTech",
  description: "ZavorTech is a software company of senior engineers serving companies and agencies.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A software company that works like part of your team."
        intro="We are senior engineers who care about clear communication, clean code and shipping on time, for businesses and the agencies that serve them."
      />
      <Section eyebrow="Our approach" title="What you can expect">
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Clear expectations">Scope, timeline and cost agreed up front, with weekly updates so nothing is a surprise.</Card>
          <Card title="AI-accelerated, human-reviewed">We use modern AI tooling to move faster, and senior engineers review everything that ships.</Card>
          <Card title="You own everything">Code lives in your repository, under your accounts. No lock-in.</Card>
        </div>
      </Section>
      <TechMarquee />
      <FinalCta />
    </>
  );
}
