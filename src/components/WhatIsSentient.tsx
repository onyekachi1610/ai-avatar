"use client";

import React from "react";
import { motion } from "framer-motion";

const WhatIsSentient = () => {
  return (
    <section className="py-32 relative z-10 border-t border-white/5 bg-black" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[#39FF14] text-sm font-bold tracking-widest uppercase mb-4 py-1 px-3 border border-[#39FF14]/30 rounded-full w-fit bg-[#39FF14]/5">
              What is Sentient?
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-8">
              A complete AI customer experience platform.
            </h3>
            
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#39FF14]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <p className="text-2xl md:text-3xl font-medium tracking-tight text-white leading-snug relative z-10">
                Not translated. Not adapted. <br />
                <span className="text-[#39FF14]">Built for Africa from day one.</span>
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center gap-8"
          >
            <p className="text-xl text-white/60 leading-relaxed">
              Sentient bridges the gap between customer expectations and brand capabilities. We deploy voice agents that handle support AND close sales. Digital avatars for web and mobile. Outbound campaigns that actually convert.
            </p>
            <p className="text-xl text-white/60 leading-relaxed border-l-2 border-[#39FF14] pl-6">
              All speaking your customers' languages natively. From Hausa and Yoruba to Igbo and Swahili, our AI understands context, emotion, and intent.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsSentient;
