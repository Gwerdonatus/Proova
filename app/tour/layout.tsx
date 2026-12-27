import { Instrument_Serif } from "next/font/google";

// One italic serif accent for the tour page's headlines; everything else uses the system (SF) stack.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-accent", display: "swap" });

export default function TourLayout({ children }: { children: React.ReactNode }) {
  return <div className={serif.variable}>{children}</div>;
}
