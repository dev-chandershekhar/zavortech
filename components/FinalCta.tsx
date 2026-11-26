import Button from "./Button";
import { BOOKING_URL } from "@/lib";

export default function FinalCta() {
  return (
    <section className="px-5 py-20">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-accent/30 bg-card px-8 py-16 text-center shadow-[0_0_80px_rgba(251,146,60,0.18)]">
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Ready to <span className="text-gradient">build the future?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Tell us what you need. Whether you are a company or an agency, we will come back with a clear plan and quote.
          </p>
          <div className="mt-8"><Button href={BOOKING_URL}>Contact Us</Button></div>
        </div>
      </div>
    </section>
  );
}
