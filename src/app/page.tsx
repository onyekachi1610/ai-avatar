"use client";

import Script from "next/script";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen flex flex-col overflow-hidden font-sans relative">
      {/* Background Effect Removed per request */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none"></div>

      {/* Header / Logo */}
      <div className="absolute top-6 left-6 z-50 flex items-center gap-4 pointer-events-none">
        <div
          className="w-16 h-10 md:w-20 bg-[#ffcc00] drop-shadow-[0_0_15px_rgba(255,204,0,0.5)] pointer-events-auto"
          style={{
            WebkitMaskImage: 'url(/MTN_Logo.png)',
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'left center',
            maskImage: 'url(/MTN_Logo.png)',
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'left center',
          }}
          aria-label="MTN"
          role="img"
        />
      </div>

      {/* Top Right Cursive Text */}
      <div className="absolute top-8 right-8 md:top-10 md:right-12 z-50 pointer-events-none transform -rotate-6">
        <h2
          className="text-[#ffcc00] text-4xl md:text-5xl drop-shadow-[0_0_20px_rgba(255,204,0,0.8)] opacity-90"
          style={{ fontFamily: 'var(--font-dancing-script), cursive' }}
        >
          Speak with Sho
        </h2>
      </div>

      {/* Main Content Area */}
      <div className="relative flex-grow flex flex-col w-full h-screen z-0 items-center justify-center">

        {/* The D-ID Agent will mount inside this targeted div */}
        <div id="did-agent-container" className="relative w-full h-full max-w-4xl max-h-[80vh] mx-auto z-20 shadow-2xl rounded-2xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm"></div>

        {/* Next.js optimized script injection for the D-ID Agent widget */}
        <Script
          type="module"
          src="https://agent.d-id.com/v2/index.js"
          data-mode="full"
          data-client-key="Z29vZ2xlLW9hdXRoMnwxMDAwNzMwOTA4NTUzMjcwNTA3MTE6bGdITm5VSlczRzJOSC1LQlIzQmRN"
          data-agent-id="v2_agt_pWqWoAhg"
          data-name="did-agent"
          data-monitor="true"
          data-target-id="did-agent-container"
          strategy="afterInteractive"
        />
      </div>
    </main>
  );
}
