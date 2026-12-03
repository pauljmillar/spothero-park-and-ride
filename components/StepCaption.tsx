import { ArrowLeft, ArrowRight } from "lucide-react";

export default function StepCaption({ step, title, text, onBack, onNext, children }: { step: number; title: string; text: string; onBack: () => void; onNext: () => void; children?: React.ReactNode }) {
  return (
    <div className="max-w-[360px]">
      <p className="text-[12px] leading-4 font-semibold uppercase tracking-wide text-sh-blue">Step {step} of 4</p>
      <h2 className="mt-2 text-[24px] leading-8 font-semibold">{title}</h2>
      <p className="mt-3 text-[16px] leading-6 text-sh-slate5">{text}</p>
      {children}
      <div className="mt-6 flex gap-3">
        <button onClick={onBack} disabled={step === 1} className="inline-flex items-center gap-2 h-10 px-5 rounded-[6px] border border-[var(--sh-input-border)] font-semibold disabled:opacity-40"><ArrowLeft size={16} />Back</button>
        <button onClick={onNext} disabled={step === 4} className="sh-btn disabled:opacity-40">Next<ArrowRight size={16} /></button>
      </div>
      <p className="mt-3 text-xs text-sh-slate5 hidden lg:block">Tip: use the ← → arrow keys.</p>
    </div>
  );
}
