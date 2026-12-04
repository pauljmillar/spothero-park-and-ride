import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import Wordmarks from "@/components/Wordmarks";

const why = [
  ["Uber Parking launched Nov 9 for commuters", "Uber Parking went live in 15 US cities, Chicago included, and Uber is pitching it at commuters. Today, parking and rides are still separate purchases in the same app."],
  ["Lyft’s parking perk ended in 2023: link parking to rides", "Parking sold as a perk next to rides did not last (Oct 2022 → May 2023). Linking parking to a ride gives drivers a reason to use both."],
  ["Metropolis sells drive-in/drive-out: plate-first answer", "The plate read is the moment the driver arrives. Use it to dispatch the Uber pickup automatically, across partner garages, without owning the hardware."],
];

export default function Home() {
  return (
    <div className="font-sh text-black">
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-sh-border">
        <div className="mx-auto max-w-5xl px-5 h-16 flex items-center justify-between gap-3">
          <span className="flex items-center gap-3"><Wordmarks /><span className="hidden md:inline text-sm text-sh-slate5">· by Paul Millar</span></span>
          <Link href="/demo" className="sh-btn !px-4 sm:!px-8 whitespace-nowrap">Try demo <ArrowRight size={16} /></Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-12 sm:py-20 grid gap-10 md:grid-cols-[1fr_300px] items-center">
        <div>
        <div className="mb-6"><Wordmarks size="lg" /></div>
        <p className="text-[12px] font-semibold uppercase tracking-wider text-sh-blue">Park + Ride</p>
        <h1 className="mt-3 text-[34px] sm:text-[40px] leading-tight font-semibold max-w-2xl">Park at the edge. Ride the last mile.</h1>
        <p className="mt-4 text-[18px] leading-7 text-sh-slate5 max-w-2xl">A one-day prototype for the Senior Director of Engineering, Driver&apos;s League role. A Glen Ellyn commuter saves <b className="text-black">$12.50 a day</b> heading to 125 S Clark: a $12 West Loop garage plus an 8-minute Route Share, instead of $29 in the Loop.</p>
        <div className="mt-8"><Link href="/demo" className="sh-btn !h-12 !px-8">Try the 60-second demo <ArrowRight size={18} /></Link></div>
        </div>
        <Link href="/demo?step=2" className="justify-self-center block w-[260px] md:w-[300px]" aria-label="Open the demo">
          <Image src="/step2.png" alt="Phone screen showing the Park + Ride trip: drive to a West Loop garage, then a Route Share, $16.50 vs $29.00" width={780} height={1688} priority className="w-full h-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.18)]" />
        </Link>
      </section>

      <section className="bg-sh-soft">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-[32px] leading-10 font-semibold">Why this idea</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {why.map(([t, d], i) => (
              <div key={i} className="bg-white border border-sh-border rounded-md p-6 shadow-[var(--shadow-card)]">
                <div className="h-8 w-8 rounded-full bg-sh-blue text-white text-sm font-semibold flex items-center justify-center">{i + 1}</div>
                <h3 className="mt-4 text-[20px] leading-7 font-semibold">{t}</h3>
                <p className="mt-2 text-[15px] leading-6 text-sh-slate5">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-[24px] font-semibold">What I&apos;d measure</h2>
          <ul className="mt-4 space-y-2 text-[16px] leading-6 list-disc pl-5 marker:text-sh-blue">
            <li>Park + Ride attach %</li><li>Rides per parking booking</li><li>% bookings with plate entry</li>
          </ul>
        </div>
        <div>
          <h2 className="text-[24px] font-semibold">What is this</h2>
          <p className="mt-4 text-[16px] leading-6 text-sh-slate5">I assume it is this way at SpotHero too: We&apos;re building prototypes quickly to communicate ideas. For production changes, our teams use a frontier model to plan, a more efficient model to build, and a different AI lab for assistance with code review. At the time of this writing, my teams are still responsible for the code their agent produces</p>
        </div>
      </section>

      <footer className="bg-sh-slate9 text-white">
        <div className="mx-auto max-w-5xl px-5 py-8 text-sm space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1"><span className="font-semibold">Paul Millar</span>
            <a className="inline-flex items-center gap-1 underline" href="https://github.com/pauljmillar" target="_blank" rel="noreferrer"><Github size={14} />GitHub</a>
            <a className="inline-flex items-center gap-1 underline" href="https://www.linkedin.com/in/paul-millar-6078243/" target="_blank" rel="noreferrer"><Linkedin size={14} />LinkedIn</a>
            <a className="inline-flex items-center gap-1 underline" href="mailto:paul.millar@gmail.com"><Mail size={14} />Email</a></div>
          <p className="opacity-80">Concept prototype · not affiliated with SpotHero or Uber. All garages, prices and times are illustrative and fictional.</p>
        </div>
      </footer>
    </div>
  );
}
