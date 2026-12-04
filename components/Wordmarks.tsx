// Plain text wordmarks only (no official logo artwork), per the concept-prototype disclaimer.
export default function Wordmarks({ size = "md" }: { size?: "md" | "lg" }) {
  const t = size === "lg" ? "text-[28px]" : "text-[18px]";
  return (
    <span className={`inline-flex items-center gap-2 ${t} leading-none`} aria-label="SpotHero by Uber, text wordmarks">
      <span className="font-bold tracking-tight text-sh-blue">SpotHero</span>
      <span className="text-sh-slate5 text-[0.7em]">×</span>
      <span className="font-bold tracking-tight text-black">Uber</span>
      <span className="ml-1 rounded-full border border-[var(--sh-border)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-sh-slate5">Concept</span>
    </span>
  );
}
