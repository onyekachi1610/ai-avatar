"use client";

import React from "react";
import { motion } from "framer-motion";
import { Grid, Settings, Upload, Activity, Layers, ActivitySquare } from "lucide-react";

const studioFeatures = [
  { icon: <Layers size={20} />, title: "Agent Builder", desc: "Design conversation flows for support AND sales. Define scripts, objection handlers, and closing sequences." },
  { icon: <ActivitySquare size={20} />, title: "Campaign Manager", desc: "Create outbound campaigns. Upload lists, set timing, define goals, and launch." },
  { icon: <Grid size={20} />, title: "Avatar Creator", desc: "Choose from pre-built avatars or design custom ones. Adjust appearance, voice, personality, and expressions." },
  { icon: <Upload size={20} />, title: "Knowledge Manager", desc: "Upload product info, pricing, sales playbooks, and support docs. Your AI learns it all." },
  { icon: <Settings size={20} />, title: "Integration Hub", desc: "Connect CRM, billing, payment, and fulfillment systems. Test before going live." },
  { icon: <Activity size={20} />, title: "Analytics Center", desc: "Track support metrics AND sales performance. See revenue impact in real-time." }
];

const SentientStudio = () => {
  return (
    <section className="py-32 relative z-10 bg-[#020202] border-t border-white/5" id="studio">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-[#39FF14] text-sm font-bold tracking-widest uppercase mb-4">The Sentient Studio</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Build Your AI Sales & Support Machine</h3>
          <p className="text-xl text-white/50">Everything you need to design, deploy, and manage your AI workforce.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Dashboard Preview UI */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative rounded-3xl bg-white/[0.02] border border-white/10 p-2 overflow-hidden shadow-2xl"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-[#39FF14]/5 to-transparent z-0 pointer-events-none"></div>
             <div className="rounded-2xl bg-black border border-white/5 overflow-hidden relative z-10">
               {/* Header mock */}
               <div className="h-12 border-b border-white/5 bg-white/5 flex items-center px-4 gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
               </div>
               
               {/* Body mock */}
               <div className="p-6 grid grid-cols-3 gap-4">
                  <div className="col-span-1 border border-[#39FF14]/20 rounded-xl bg-[#39FF14]/5 h-32 flex flex-col justify-between p-4">
                    <div className="w-8 h-8 rounded-full bg-[#39FF14]/20 flex items-center justify-center text-[#39FF14]"><Activity size={16} /></div>
                    <div>
                      <div className="text-2xl font-bold text-white mb-1">85%</div>
                      <div className="text-xs text-[#39FF14]">FCR Rate ↑</div>
                    </div>
                  </div>
                  <div className="col-span-2 border border-white/10 rounded-xl bg-white/5 h-32 p-4 flex flex-col justify-end">
                     <div className="flex items-end gap-2 h-16">
                       {[30, 50, 40, 70, 60, 90, 80].map((h, i) => (
                         <div key={i} className="flex-1 bg-white/20 rounded-t-sm" style={{ height: `${h}%` }}></div>
                       ))}
                     </div>
                  </div>
                  
                  <div className="col-span-3 border border-white/10 rounded-xl bg-white/5 p-4 mt-2">
                    <div className="flex flex-col gap-3">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-white/10"></div>
                           <div className="flex-1">
                             <div className="h-2 w-1/3 bg-white/20 rounded-full mb-2"></div>
                             <div className="h-1 w-1/4 bg-white/10 rounded-full"></div>
                           </div>
                        </div>
                      ))}
                    </div>
                  </div>
               </div>
             </div>
          </motion.div>

          <div className="order-1 lg:order-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            {studioFeatures.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-10 h-10 rounded-lg bg-[#39FF14]/10 flex items-center justify-center text-[#39FF14] mb-4">
                  {feat.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{feat.title}</h4>
                <p className="text-sm text-white/50 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SentientStudio;
