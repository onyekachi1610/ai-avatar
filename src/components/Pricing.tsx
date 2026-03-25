"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Starter",
    description: "For teams getting started",
    price: "Free to start",
    subtext: "→ Pay as you grow",
    features: [
      "Up to 5,000 conversations/month",
      "2 languages",
      "1 voice agent",
      "Basic avatar",
      "Inbound only",
      "Community support"
    ],
    recommended: false
  },
  {
    name: "Growth",
    description: "For scaling businesses",
    price: "Custom",
    subtext: "Contact for pricing",
    features: [
       "Up to 50,000 conversations/month",
       "5 languages",
       "5 voice agents",
       "Custom avatars",
       "Inbound + Outbound",
       "Campaign manager",
       "Priority support"
    ],
    recommended: true
  },
  {
    name: "Enterprise",
    description: "For large organizations",
    price: "Infrastructure",
    subtext: "No per-minute fees",
    features: [
      "Unlimited conversations",
      "All languages",
      "Unlimited agents & avatars",
      "Full campaign suite",
      "Custom model training",
      "Dedicated infrastructure",
      "On-premise option",
      "24/7 support + TAM"
    ],
    recommended: false
  }
];

const Pricing = () => {
  return (
    <section className="py-32 relative z-10 bg-black" id="pricing">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-[#39FF14] text-sm font-bold tracking-widest uppercase mb-4">Pricing</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Simple, scalable plans</h3>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">Choose the processing power that matches your pipeline flow. Cloud, on-premise, or hybrid.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative rounded-[2rem] p-10 flex flex-col h-full transition-all duration-300 ${
                tier.recommended 
                  ? "bg-white/[0.03] border-2 border-[#39FF14] shadow-[0_0_50px_rgba(57,255,20,0.1)] hover:shadow-[0_0_80px_rgba(57,255,20,0.25)]" 
                  : "bg-white/[0.02] border border-white/10 hover:border-[#39FF14]/50 hover:shadow-[0_10px_40px_-10px_rgba(57,255,20,0.15)] hover:bg-white/[0.04]"
              }`}
            >
              {tier.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#39FF14] text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Recommended
                </div>
              )}
              
              <div className="mb-8">
                <h4 className="text-2xl font-bold text-white mb-2">{tier.name}</h4>
                <p className="text-white/50">{tier.description}</p>
              </div>

              <div className="mb-10 pb-10 border-b border-white/10">
                <div className="text-4xl font-bold tracking-tighter text-white mb-2">{tier.price}</div>
                <div className="text-sm font-medium text-[#39FF14]">{tier.subtext}</div>
              </div>

              <ul className="flex flex-col gap-4 mb-10 flex-1">
                {tier.features.map(feature => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={18} className="text-[#39FF14] shrink-0 mt-0.5" />
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                tier.recommended 
                  ? "bg-[#39FF14] text-black hover:bg-white hover:text-black" 
                  : "bg-white/10 text-white hover:bg-white hover:text-black"
              }`}>
                {tier.name === "Growth" ? "Contact Support" : "Get Started"}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
