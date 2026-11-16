const AMBER = "#F59E0B";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="16 18 88 86" fill="none" aria-hidden className={className}>
      <g strokeWidth="1.2" strokeLinejoin="round">
        <path d="M 20 22 H 84 L 64 42 H 20 Z" fill="currentColor" stroke="currentColor" />
        <path d="M 88 22 H 100 V 32 L 32 100 H 20 V 90 Z" fill={AMBER} stroke={AMBER} />
        <path d="M 58 78 H 100 V 98 H 38 Z" fill="currentColor" stroke="currentColor" />
      </g>
    </svg>
  );
}

// The white parts of the supplied logo use currentColor so it reads on light and dark themes.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-lg font-bold tracking-tighter ${className}`.trim()}>
      <LogoMark />
      <span>
        Zavor<span style={{ color: AMBER }}>Tech</span>
      </span>
    </span>
  );
}
