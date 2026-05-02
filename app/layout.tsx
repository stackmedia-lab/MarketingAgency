import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothCursor from "@/components/SmoothCursor";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Instrument_Serif({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: "Fabrica® Studio — Web Design, Branding & Digital Growth",
  description: "Independent agency crafting brand identity, web experiences and performance marketing systems for ambitious teams.",
  metadataBase: new URL("https://example.com"),
  openGraph: { title: "Fabrica® Studio", description: "Web design, branding & digital growth.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="bg-bg text-ink min-h-screen flex flex-col antialiased">
        <SmoothCursor />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
