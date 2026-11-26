import Link from "next/link";
import { BOOKING_URL } from "@/lib";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function Button({ href, children, variant = "primary", className = "" }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-[14px] px-5 py-3 text-sm font-semibold transition-all";
  const styles =
    variant === "primary"
      ? "bg-accent text-accent-fg glow-btn hover:brightness-110"
      : "border border-accent/40 text-accent hover:bg-accent/10";
  const track = href === BOOKING_URL ? "plausible-event-name=Book+Audit Click" : "";
  return (
    <Link href={href} className={`${base} ${styles} ${track} ${className}`.trim()}>
      {children}
    </Link>
  );
}
