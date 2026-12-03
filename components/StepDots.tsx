export default function StepDots({ step, total = 4 }: { step: number; total?: number }) {
  return (
    <div className="flex items-center gap-2 text-sm text-sh-slate5" aria-label={`Step ${step} of ${total}`}>
      <span>Step {step} of {total}</span>
      <span className="flex gap-1.5">{Array.from({ length: total }, (_, i) => (
        <span key={i} className={`h-2 w-2 rounded-full ${i < step ? "bg-sh-blue" : "bg-[var(--sh-border)]"}`} />
      ))}</span>
    </div>
  );
}
