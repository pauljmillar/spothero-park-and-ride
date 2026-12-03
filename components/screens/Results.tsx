import { ArrowLeft, MapPin, ChevronRight, ParkingSquare } from "lucide-react";
import s from "@/data/scenario.json";
const m = (n: number) => `$${n.toFixed(2)}`;
export default function Results({ onNext }: { onNext: () => void }) {
  const p = s.parkAndRide;
  return (
    <div className="flex-1 flex flex-col px-4 pb-4">
      <div className="flex items-center gap-3 py-3"><ArrowLeft size={22} /><h1 className="text-[20px] font-bold">Parking</h1></div>
      <div className="flex items-center gap-2 flex-wrap">
        <span className="ub-chip flex items-center gap-1.5"><MapPin size={14} />{s.commuter.destinationAddress}</span>
        <span className="ub-chip">Thu, {s.commuter.window.start.replace(" AM", "")} AM – 5:30 PM</span>
      </div>
      <button onClick={onNext} className="ub-card mt-4 text-left !p-0 overflow-hidden !border-2 !border-black">
        <div className="bg-ub-posbg text-ub-pos text-[14px] font-semibold px-4 py-2">Save {m(p.savingsVsDowntown)} vs. parking downtown</div>
        <div className="p-4 flex items-center gap-3">
          <div className="flex-1">
            <div className="text-[18px] font-bold">Park + Ride</div>
            <div className="text-[14px] text-ub-g600">{p.garage.name} + {p.ride.product}</div>
            <div className="text-[14px] mt-1 font-medium">{m(p.total)} total · arrive {p.arrive} · +{p.deltaMinutes} min</div>
          </div>
          <ChevronRight size={22} />
        </div>
      </button>
      <p className="mt-5 mb-2 text-[14px] font-semibold text-ub-g600">Near your destination</p>
      <div className="space-y-3">
        {s.downtownOptions.map((g) => (
          <div key={g.name} className="ub-card flex items-center gap-3">
            <ParkingSquare size={22} className="text-ub-g500" />
            <div className="flex-1"><div className="font-semibold text-[16px]">{g.name}</div>
              <div className="text-[13px] text-ub-g600">{g.distanceMi} mi · {g.entry === "plate" ? "Plate entry" : "Scan QR"}</div></div>
            <div className="font-semibold">{m(g.price)}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-4"><button className="ub-btn" onClick={onNext}>See Park + Ride</button></div>
    </div>
  );
}
