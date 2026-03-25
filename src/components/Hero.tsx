"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, PhoneCall, ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-pulse-slow"></span>
              <span className="text-sm font-medium text-white/80">Sentient by Unotelos</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] text-white">
              AI That Speaks <br />
              <span className="text-[#39FF14]">Africa</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/60 max-w-xl leading-relaxed">
              Meet your new customer experience team. AI voice agents and digital avatars that handle support, close sales, and run campaigns—in your customers' native languages.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <a href="#demo" className="px-8 py-4 rounded-full bg-[#39FF14] text-black font-semibold text-lg flex items-center gap-2 transition-all hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] hover:-translate-y-1 active:scale-95 group">
                Try Live Demo
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#video" className="px-8 py-4 rounded-full bg-white/10 text-white border border-white/20 font-semibold text-lg backdrop-blur-md transition-all hover:bg-white hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                Watch 2-Min Video
              </a>
              <a href="#contact" className="px-8 py-4 text-white hover:text-[#39FF14] underline-offset-8 decoration-[#39FF14]/50 hover:underline transition-all font-medium hover:scale-105">
                Talk to Us
              </a>
            </div>
          </motion.div>

          {/* Visual Placeholder for Animated Avatar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -10, rotateX: 2, rotateY: -2, zIndex: 50 }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
            style={{ perspective: 1000 }}
            className="relative lg:h-[600px] w-full flex items-center justify-center cursor-pointer group"
          >
            {/* Glossy Card representing the visual avatar container */}
            <div className="relative w-full max-w-[500px] aspect-square lg:aspect-auto lg:h-[90%] rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-3xl overflow-hidden shadow-2xl flex flex-col justify-end p-8 transition-all group-hover:border-[#39FF14]/40 group-hover:shadow-[0_0_50px_rgba(57,255,20,0.15)]">
              
              {/* Fake Avatar Graphics */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
              
              {/* Animated Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
                <div className="absolute inset-0 border border-[#39FF14]/20 rounded-full animate-spin-slow" style={{ margin: '15%' }}></div>
                <div className="absolute inset-0 border border-[#39FF14]/40 rounded-full animate-spin-slow" style={{ margin: '25%', animationDirection: 'reverse', animationDuration: '12s' }}></div>
              </div>
              
              <div className="relative z-20 flex flex-col gap-4">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-[#39FF14] font-medium flex items-center gap-2 mb-2">
                      <PhoneCall size={16} className="animate-pulse" />
                      Speaking Hausa
                    </div>
                    <div className="text-3xl font-bold tracking-tight text-white mb-1">Fatima</div>
                    <div className="text-white/50 text-sm">Customer Support Agent</div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover-jiggle">
                    <MessageSquare size={20} className="text-white" />
                  </div>
                </div>
                
                {/* Audio Wave Simulator */}
                <div className="flex gap-1 items-center h-8">
                  {[...Array(20)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: ["20%", "100%", "20%"] }}
                      transition={{ 
                        duration: 1 + Math.random(), 
                        repeat: Infinity, 
                        delay: Math.random() 
                      }}
                      className="w-full bg-[#39FF14] rounded-t-sm"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Trusted By Section inside Hero Wrapper */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-24 pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <p className="text-white/40 text-sm font-medium tracking-wider uppercase mb-2">Trusted By</p>
            <p className="text-white font-medium text-lg">Powering 10M+ conversations monthly across Africa</p>
          </div>
          
          <div className="flex gap-10 items-center flex-wrap justify-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <img src="/logos/mtn.png" alt="MTN" className="h-10 w-auto object-contain filter invert opacity-90" />
            <img src="/logos/logo1.png" alt="Bank" className="h-8 w-auto object-contain filter invert opacity-80" />
            <img src="/logos/logo2.png" alt="Utility" className="h-8 w-auto object-contain filter invert opacity-80" />
            <img src="/logos/logo3.png" alt="Healthcare" className="h-8 w-auto object-contain filter invert opacity-80" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
