import { Archivo, Archivo_Narrow, Instrument_Serif } from "next/font/google";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-accent", display: "swap" });

// Desktop tour type. Not preloaded: the files download only where the desktop layout shows,
// so phones never fetch them.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap", preload: false });
const archivoNarrow = Archivo_Narrow({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-archivo-narrow", display: "swap", preload: false });

export default function TourLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${serif.variable} ${archivo.variable} ${archivoNarrow.variable}`}>{children}</div>;
}
