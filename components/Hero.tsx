import Button from "./Button";
import { BOOKING_URL } from "@/lib";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div className="relative mx-auto max-w-5xl px-5 pb-24 pt-20 text-center md:pt-28">
        <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
          <span className="text-gradient">Software Built</span>
          <br />
          for Companies <span className="text-gradient">&amp; Agencies</span>
        </h1>
        <p className="mt-8 text-2xl text-muted">
          What we do: <span className="font-semibold text-accent">Web apps. Mobile. APIs. AI.</span>
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          A software company that ships production-grade products for businesses, and plugs in as a
          white-label engineering team for agencies. Senior engineers, AI-accelerated delivery, clear
          communication.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={BOOKING_URL}>Start Project</Button>
          <Button href="/services" variant="secondary">Explore Our Services</Button>
        </div>
      </div>
    </section>
  );
}
