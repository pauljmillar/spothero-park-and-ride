import { ArrowLeft, Car, ScanLine } from "lucide-react";
import s from "@/data/scenario.json";
const m = (n: number) => `$${n.toFixed(2)}`;
export default function Confirm({ onNext }: { onNext: () => void }) {
  const p = s.parkAndRide;
  return (
    <div className="flex-1 flex flex-col px-4 pb-4">
      <div className="flex items-center gap-3 py-3"><ArrowLeft size={22} /><h1 className="text-[20px] font-bold">Confirm</h1></div>
      <div className="ub-card space-y-3">
        <div className="flex justify-between gap-3"><div><div className="font-semibold">{p.garage.name}</div><div className="text-[13px] text-ub-g600">{s.commuter.date.split(",")[0]}, {s.commuter.window.start} – {s.commuter.window.end}</div></div><b>{m(p.garage.price)}</b></div>
        <div className="flex justify-between gap-3"><div><div className="font-semibold">Route Share to {s.commuter.destinationAddress}</div><div className="text-[13px] text-ub-g600">Scheduled for when you arrive</div></div><b>{m(p.ride.price)}</b></div>
        <div className="border-t border-[var(--ub-border)] pt-3 flex justify-between text-[18px] font-bold"><span>Total</span><span>{m(p.total)}</span></div>
      </div>
      <div className="ub-card mt-3 flex gap-3 items-start"><ScanLine size={22} className="mt-0.5" />
        <div><div className="font-semibold">Your plate is your pass</div><div className="text-[14px]">{s.commuter.vehicle.description} · {s.commuter.vehicle.plate}</div><div className="text-[13px] text-ub-g600">Plate entry at this garage: just drive in</div></div></div>
      <div className="ub-card mt-3 flex gap-3 items-center text-[14px]"><Car size={20} className="hidden" />Uber Wallet · Visa ••••</div>
      <p className="mt-3 text-[13px] text-ub-g600">Your ride is requested automatically when the garage reads your plate.</p>
      <div className="mt-auto pt-4"><button className="ub-btn" onClick={onNext}>Reserve and schedule ride</button></div>
    </div>
  );
}
