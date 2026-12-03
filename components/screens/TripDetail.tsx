import { ArrowLeft, Car, Users, Clock } from "lucide-react";
import RouteSvg from "../RouteSvg";
import CostBars from "../CostBars";
import s from "@/data/scenario.json";
export default function TripDetail({ onNext }: { onNext: () => void }) {
  const p = s.parkAndRide;
  const rows = [
    { icon: <Car size={18} />, t: "Drive", sub: `7:45 → 8:27 AM · ${p.garage.driveMinutes} min`, d: `${p.garage.name}, ${p.garage.address}` },
    { icon: <Users size={18} />, t: p.ride.product, sub: `${p.ride.departs.replace(" AM","")} → ${p.ride.arrives} · ${p.ride.minutes} min`, d: `Pickup at ${p.ride.pickup.toLowerCase().replace("garage level","garage Level")}` },
    { icon: <Clock size={18} />, t: "Walk", sub: `${p.walkMinutes} min`, d: s.commuter.destinationAddress },
  ];
  return (
    <div className="flex-1 flex flex-col px-4 pb-4">
      <div className="flex items-center gap-3 py-3"><ArrowLeft size={22} /><h1 className="text-[20px] font-bold">Park + Ride</h1></div>
      <RouteSvg />
      <ol className="mt-4 space-y-3">
        {rows.map((r) => (
          <li key={r.t} className="flex gap-3"><span className="mt-0.5 h-8 w-8 rounded-full bg-ub-g100 flex items-center justify-center shrink-0">{r.icon}</span>
            <div><div className="text-[15px] font-semibold">{r.t} <span className="font-normal text-ub-g600">· {r.sub}</span></div><div className="text-[13px] text-ub-g600">{r.d}</div></div></li>
        ))}
      </ol>
      <div className="mt-5"><CostBars /></div>
      <p className="mt-4 text-[13px] bg-ub-g100 rounded-lg px-3 py-2">Uber One: ${p.uberOneCredit.toFixed(2)} back in credits on parking</p>
      <div className="mt-auto pt-4"><button className="ub-btn" onClick={onNext}>Continue</button></div>
    </div>
  );
}
