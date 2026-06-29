import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ResearchBanner from "@/components/ResearchBanner";
import AgeGate from "@/components/AgeGate";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wisconsin Peptides | Research-Grade Peptides",
  description:
    "Wisconsin Peptides supplies third-party verified, research-grade peptides for scientific investigation. For research use only. Not for human consumption.",
  keywords: "research peptides, BPC-157, semaglutide, tirzepatide, research chemicals",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh flex flex-col bg-white text-[#111111]">
        <AgeGate />
        <ResearchBanner />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
