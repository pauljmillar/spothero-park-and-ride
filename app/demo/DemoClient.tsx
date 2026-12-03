"use client";
import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PhoneFrame from "@/components/PhoneFrame";
import StepCaption from "@/components/StepCaption";
import StepDots from "@/components/StepDots";
import Results from "@/components/screens/Results";
import TripDetail from "@/components/screens/TripDetail";
import Confirm from "@/components/screens/Confirm";
import Arrival from "@/components/screens/Arrival";

const captions = [
  { title: "Parking near your office", text: "Parking on Uber already shows garages near your destination. Park + Ride adds one more option at the top." },
  { title: "See the trip and the savings", text: "Drive to a garage at the edge of the Loop, then take a Route Share for the last mile. About the same time, $12.50 less." },
  { title: "One tap books both", text: "The garage reservation and the morning ride go out in one booking. Your plate is your parking pass." },
  { title: "Drive in, ride out", text: "When the garage reads your plate, the gate opens and your Uber is requested. No app to open, nothing to scan." },
];

function Demo() {
  const router = useRouter();
  const sp = useSearchParams();
  const raw = parseInt(sp.get("step") || "1", 10);
  const step = Math.min(4, Math.max(1, isNaN(raw) ? 1 : raw));
  const [finished, setFinished] = useState(false);
  const go = useCallback((n: number) => { setFinished(false); router.replace(`/demo?step=${Math.min(4, Math.max(1, n))}`, { scroll: false }); }, [router]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(step + 1); if (e.key === "ArrowLeft") go(step - 1); };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [step, go]);
  const next = () => go(step + 1);
  const c = captions[step - 1];
  return (
    <div className="min-h-screen bg-sh-soft font-sh">
      <header className="flex items-center justify-between px-5 py-4 bg-white border-b border-sh-border">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-sh-blue"><ArrowLeft size={16} />Back to overview</Link>
        <StepDots step={step} />
      </header>
      <main className="mx-auto max-w-5xl px-5 py-8 grid gap-8 lg:grid-cols-[360px_1fr] items-start justify-items-center lg:justify-items-start">
        <StepCaption step={step} title={c.title} text={c.text} onBack={() => go(step - 1)} onNext={next}>
          {step === 4 && finished && (
            <div className="mt-4 text-xs text-sh-slate5 border-t border-sh-border pt-3">What I&apos;d measure: Park + Ride attach % · rides per parking booking · % bookings with plate entry</div>
          )}
        </StepCaption>
        <div className="w-full lg:justify-self-center">
          <PhoneFrame>
            <div key={step} className="flex-1 flex flex-col">
              {step === 1 && <Results onNext={next} />}
              {step === 2 && <TripDetail onNext={next} />}
              {step === 3 && <Confirm onNext={next} />}
              {step === 4 && <Arrival onDone={setFinished} />}
            </div>
          </PhoneFrame>
        </div>
      </main>
    </div>
  );
}
export default function DemoClient() { return <Suspense><Demo /></Suspense>; }
