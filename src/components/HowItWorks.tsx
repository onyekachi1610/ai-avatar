"use client";

import React from "react";
import { motion } from "framer-motion";
import { Link2, Cog, PlaySquare, TrendingUp } from "lucide-react";

const steps = [
  {
    num: "1",
    icon: <Link2 size={24} />,
    title: "Connect",
    desc: "Bring your phone numbers, CRM, and backend systems. Upload your knowledge and sales playbooks."
  },
  {
    num: "2",
    icon: <Cog size={24} />,
    title: "Configure",
    desc: "Build your AI agents for support and sales. Define conversation flows, offers, and business rules."
  },
  {
    num: "3",
    icon: <PlaySquare size={24} />,
    title: "Deploy",
    desc: "Go live in days. Handle inbound support. Launch outbound campaigns. Start closing deals."
  },
  {
    num: "4",
    icon: <TrendingUp size={24} />,
    title: "Optimize",
    desc: "Learn from every conversation. Improve scripts. Increase conversions. Scale what works."
  }
];

const HowItWorks = () => {
  return (
    <section className="py-32 relative z-10 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-[#39FF14] text-sm font-bold tracking-widest uppercase mb-4">Process</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white">How It Works</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[4.5rem] left-20 right-20 h-0.5 bg-gradient-to-r from-transparent via-[#39FF14]/30 to-transparent z-0"></div>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -10 }}
              className="relative z-10 flex flex-col flex-1 items-center text-center group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-black border border-[#39FF14]/50 shadow-[0_0_30px_rgba(57,255,20,0.15)] flex items-center justify-center text-[#39FF14] mb-6 relative transition-all duration-300 group-hover:bg-[#39FF14]/10 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(57,255,20,0.4)]">
                {step.icon}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#39FF14] text-black font-bold flex items-center justify-center text-sm border-4 border-black transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
                  {step.num}
                </div>
              </div>
              
              <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-[#39FF14] transition-colors duration-300">{step.title}</h4>
              <p className="text-white/60 leading-relaxed transition-colors duration-300 group-hover:text-white/80">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
