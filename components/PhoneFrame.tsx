import { Signal, BatteryFull } from "lucide-react";
import ConceptLabel from "./ConceptLabel";

export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-ub mx-auto w-full max-w-[390px] min-[430px]:w-[390px] min-[430px]:rounded-[44px] min-[430px]:border-[10px] min-[430px]:border-black min-[430px]:shadow-[var(--shadow-phone)] bg-white overflow-hidden flex flex-col h-[844px] max-h-[calc(100dvh-120px)] min-[430px]:max-h-none min-[430px]:h-[844px]" style={{ minHeight: 560 }}>
      <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[14px] font-semibold shrink-0">
        <span>7:41</span>
        <span className="flex items-center gap-1.5"><Signal size={14} /><BatteryFull size={18} /></span>
      </div>
      <div className="flex-1 overflow-y-auto flex flex-col">{children}</div>
      <div className="shrink-0 border-t border-[var(--ub-border)]"><ConceptLabel /></div>
    </div>
  );
}
