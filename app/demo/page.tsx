import type { Metadata } from "next";
import DemoClient from "./DemoClient";
export const metadata: Metadata = { title: "Park + Ride demo — a concept by Paul Millar" };
export default function Page() { return <DemoClient />; }
