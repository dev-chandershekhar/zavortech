import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import BookingEmbed from "@/components/BookingEmbed";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | ZavorTech",
  description: "Start a project with ZavorTech. Book a call or send us a message.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start your project."
        intro="Companies and agencies welcome. Book a call or tell us what you need."
      />
      <Section title="Book a call">
        <BookingEmbed />
      </Section>
      <Section tone="soft" title="Or send a message">
        <ContactForm />
        <p className="mt-8 text-sm text-muted">
          Prefer email? Write to <a className="font-semibold text-accent hover:underline" href="mailto:hello@example.com">hello@example.com</a>.
        </p>
      </Section>
    </>
  );
}
