"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Users, Coins, ArrowRight } from "lucide-react";

const reasons = [
  { icon: <Globe size={24} />, title: "Built for Africa", desc: "Not a US product localized. Built from day one for African languages, accents, and contexts." },
  { icon: <Users size={24} />, title: "Support + Sales", desc: "The only platform that handles customer service AND drives revenue. Same AI, dual purpose." },
  { icon: <Coins size={24} />, title: "Real Transactions", desc: "Your AI doesn't just talk. It checks balances, processes payments, closes sales, activates services." }
];

const WhySentient = () => {
  return (
    <section className="py-32 relative z-10 bg-transparent border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[#39FF14] text-sm font-bold tracking-widest uppercase mb-4">Why Sentient?</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-10">The Unfair Advantage</h3>
            
            <div className="flex flex-col gap-10">
              {reasons.map((reason, i) => (
                <motion.div 
                  key={reason.title} 
                  className="flex gap-6 group hover:translate-x-2 transition-transform cursor-pointer"
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.15 }}
                >
                  <div className="mt-1 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-[#39FF14]/10 group-hover:text-[#39FF14] group-hover:border-[#39FF14]/30 transition-colors">
                    {reason.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{reason.title}</h4>
                    <p className="text-white/60 leading-relaxed text-lg">{reason.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, rotateX: 1, rotateY: -1 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="bg-[#39FF14] rounded-3xl p-10 lg:p-14 relative overflow-hidden group cursor-pointer shadow-none hover:shadow-[0_0_60px_rgba(57,255,20,0.3)] duration-300"
          >
            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            
            <div className="relative z-10">
              <div className="text-black font-black italic text-3xl mb-8 tracking-tighter">MTN</div>
              
              <blockquote className="text-2xl lg:text-3xl font-bold text-black leading-tight mb-8">
                "Sentient doesn't just handle support—it sells. Our CVM campaign conversion rates jumped 23% with AI-powered outreach. And customers actually prefer talking to the AI."
              </blockquote>
              
              <div className="text-black/80 font-medium mb-12 uppercase tracking-widest text-sm">
                — Head of Digital Experience
              </div>
              
              <div className="grid grid-cols-2 gap-6 border-t border-black/20 pt-8 mb-8">
                <div>
                  <div className="text-4xl font-black text-black mb-1">40%</div>
                  <div className="text-sm font-bold text-black/70">Cost Reduction</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-black mb-1">85%</div>
                  <div className="text-sm font-bold text-black/70">First-Call Resolution</div>
                </div>
              </div>

              <a href="#" className="inline-flex items-center gap-2 text-black font-bold hover:gap-4 transition-all uppercase tracking-widest text-sm">
                Read Full Case Study <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhySentient;
