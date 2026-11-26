import Link from "next/link";
import Button from "./Button";
import Logo from "./Logo";
import { BOOKING_URL, BRAND } from "@/lib";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" aria-label={BRAND}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-fg/85 hover:text-accent">
              {l.label}
            </Link>
          ))}
        </nav>
        <Button href={BOOKING_URL} className="hidden sm:inline-flex">
          Start Your Project
        </Button>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-line px-5 py-2 text-sm text-muted md:hidden" aria-label="Mobile">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="whitespace-nowrap hover:text-fg">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
