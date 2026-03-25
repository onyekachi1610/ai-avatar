import React from "react";
import { 
  Hero, 
  WhatIsSentient, 
  FeaturesGrid, 
  AITeam, 
  UseCases, 
  SentientStudio,
  HowItWorks,
  Pricing,
  WhySentient,
  FAQ,
  Footer
} from "@/components";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <WhatIsSentient />
      <FeaturesGrid />
      <AITeam />
      <SentientStudio />
      <HowItWorks />
      <UseCases />
      <WhySentient />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}
