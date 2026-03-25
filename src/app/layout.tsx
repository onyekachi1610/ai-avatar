import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sentient by Unotelos - AI That Speaks Africa",
  description: "Meet your new customer experience team. AI voice agents and digital avatars that handle support, close sales, and run campaigns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${outfit.variable} font-sans bg-[#0a0a0b] text-white antialiased selection:bg-[#39FF14] selection:text-black min-h-screen flex flex-col`}
      >
        <ParticleBackground />
        <Navbar />
        <main className="flex-1 relative z-10 w-full overflow-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
