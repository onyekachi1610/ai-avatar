import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MTN DigiFest Ghana 2026 — AI Co-Presenter",
  description: "Emmanuel Koomson & AI Digital Twin Keynote Presentation at MTN DigiFest Ghana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth h-full">
      <body
        className={`${outfit.variable} font-sans bg-[#070709] text-white antialiased selection:bg-[#FFCC00] selection:text-black min-h-screen flex flex-col overflow-hidden`}
      >
        <main className="flex-1 relative z-10 w-full h-full flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
