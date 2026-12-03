"use client";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import s from "@/data/scenario.json";

export default function Arrival({ onDone }: { onDone?: (v: boolean) => void }) {
  const [shown, setShown] = useState(-1); // -1 not started
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const steps = s.arrival.steps;
  const start = () => {
    setShown(0);
    steps.forEach((_, i) => i > 0 && timers.current.push(setTimeout(() => setShown(i), i * 900)));
    timers.current.push(setTimeout(() => { setShown(steps.length); onDone?.(true); }, steps.length * 900));
  };
  const restart = () => { timers.current.forEach(clearTimeout); timers.current = []; setShown(-1); onDone?.(false); };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  return (
    <div className="flex-1 flex flex-col px-4 pb-4">
      <div className="py-3"><h1 className="text-[20px] font-bold">Thursday commute</h1></div>
      <div className="ub-card"><div className="font-semibold">Arriving at {s.parkAndRide.garage.name}</div><div className="text-[14px] text-ub-g600">ETA {s.arrival.steps[0].time}</div></div>
      <ul className="mt-4 space-y-3">
        {steps.map((st, i) => i <= shown && (
          <li key={i} className="pop flex gap-3 items-start"><CheckCircle2 className="text-ub-pos shrink-0" size={22} />
            <div><div className="text-[15px] font-medium">{st.label}</div><div className="text-[12px] text-ub-g600">{st.time}</div></div></li>
        ))}
      </ul>
      {shown >= steps.length && (
        <div className="pop ub-card mt-5 !border-2 !border-black">
          <div className="text-[18px] font-bold">You&apos;re on your way. Arrive {s.parkAndRide.ride.arrives}.</div>
          <div className="mt-2 text-[14px]"><b className="text-ub-pos">${s.parkAndRide.savingsVsDowntown.toFixed(2)} saved today</b> · about ${s.monthly.savings} a month at {s.monthly.daysPerWeek} days a week</div>
        </div>
      )}
      <div className="mt-auto pt-4 text-center">
        {shown === -1 && <button className="ub-btn" onClick={start}>Simulate arrival</button>}
        {shown >= steps.length && <button className="text-[15px] underline font-medium" onClick={restart}>Restart demo</button>}
      </div>
    </div>
  );
}
