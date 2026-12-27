import { Outfit } from "next/font/google";

// The explainer video's headlines are set in Outfit; the tour page matches it.
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display", display: "swap" });

export default function TourLayout({ children }: { children: React.ReactNode }) {
  return <div className={outfit.variable}>{children}</div>;
}
