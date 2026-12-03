import s from "@/data/scenario.json";
const money = (n: number) => `$${n.toFixed(2)}`;
export default function CostBars() {
  const down = s.downtownOptions[0].price, pr = s.parkAndRide.total;
  const pct = Math.round((pr / down) * 100);
  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between text-[14px]"><span>Park downtown</span><b>{money(down)}</b></div>
        <div className="mt-1.5 h-2.5 rounded-full bg-[var(--ub-gray-300)]" style={{ width: "100%" }} />
      </div>
      <div>
        <div className="flex justify-between text-[14px]"><span>Park + Ride</span><b>{money(pr)}</b></div>
        <div className="mt-1.5 h-2.5 rounded-full bg-black" style={{ width: `${pct}%` }} />
        <p className="mt-1 text-[12px] text-ub-g600">{money(s.parkAndRide.garage.price)} parking + {money(s.parkAndRide.ride.price)} ride</p>
      </div>
    </div>
  );
}
