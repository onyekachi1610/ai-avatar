"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mic2, UserSquare2, BrainCircuit, Zap } from "lucide-react";

const teamData = [
  {
    icon: <Mic2 size={24} className="text-[#39FF14]" />,
    title: "Voice Agents",
    subtitle: "Your 24/7 team for support AND sales",
    description: "AI agents that answer calls, make calls, and get results. Handle support tickets. Qualify leads. Close sales. Run collections. In Hausa, Yoruba, Igbo, Swahili, and 10+ more languages.",
    examples: [
      { label: "Inbound", text: "'Check my balance' → Balance retrieved and spoken in 2 seconds" },
      { label: "Outbound", text: "'Hi Mrs. Adaeze, I'm calling about an exclusive 50% data bonus available for you today...'" }
    ]
  },
  {
    icon: <UserSquare2 size={24} className="text-[#39FF14]" />,
    title: "Digital Avatars",
    subtitle: "The face of your brand—online and in-store",
    description: "Photorealistic AI avatars for your website, mobile app, and kiosks. Customers can see who they're talking to. Expressive. Engaging. Sells and supports.",
    features: [
      "Custom avatar creation — Design avatars that represent your brand",
      "Lip-sync in any language — Natural speech animation",
      "Emotion & expression — Responds to conversation context",
      "Embed anywhere — Web widget, mobile SDK, in-store kiosks",
      "Product demos — Avatars that showcase and explain your products"
    ]
  }
];

const AITeam = () => {
  return (
    <section className="py-32 relative z-10 bg-black border-t border-white/5" id="avatars">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-[#39FF14] text-sm font-bold tracking-widest uppercase mb-4">The Platform</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Meet Your AI Team</h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {teamData.map((item, i) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/[0.02] border border-white/10 rounded-[2rem] p-10 flex flex-col h-full"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/20 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white tracking-tight">{item.title}</h4>
                </div>
              </div>
              <p className="text-[#39FF14] font-medium mb-4">{item.subtitle}</p>
              <p className="text-white/70 text-lg leading-relaxed mb-8">{item.description}</p>
              
              <div className="mt-auto bg-black p-6 rounded-2xl border border-white/5">
                {item.examples && (
                  <div className="flex flex-col gap-4">
                    {item.examples.map(ex => (
                      <div key={ex.label}>
                        <span className="text-white/40 text-sm uppercase tracking-wider font-bold block mb-1">{ex.label}:</span>
                        <p className="text-white/80 font-medium italic">{ex.text}</p>
                      </div>
                    ))}
                  </div>
                )}
                {item.features && (
                  <ul className="flex flex-col gap-3">
                    {item.features.map(f => {
                      const [bold, normal] = f.split(' — ');
                      return (
                        <li key={bold} className="text-white/70 text-sm flex gap-3">
                          <span className="text-[#39FF14] mt-1">•</span>
                          <span><strong className="text-white font-semibold">{bold}</strong> — {normal}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Engine Layers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-[#050505] border border-white/5 rounded-[2rem] p-10 flex items-start gap-6 group hover:border-white/20 transition-colors"
          >
            <div className="bg-white/5 p-4 rounded-xl border border-white/10 mt-1">
              <BrainCircuit className="text-white group-hover:text-[#39FF14] transition-colors" size={28} />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-white mb-2">Knowledge AI</h4>
              <p className="text-[#39FF14] font-medium text-sm mb-3">Instantly accessible intelligence</p>
              <p className="text-white/60">Upload your FAQs, product docs, pricing, and sales playbooks. Sentient learns it all and uses it to answer questions AND close deals.</p>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="bg-[#050505] border border-white/5 rounded-[2rem] p-10 flex items-start gap-6 group hover:border-[#39FF14]/30 transition-colors"
          >
             <div className="bg-[#39FF14]/10 p-4 rounded-xl border border-[#39FF14]/20 mt-1">
              <Zap className="text-[#39FF14]" size={28} />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-white mb-2">Action Engine</h4>
              <p className="text-[#39FF14] font-medium text-sm mb-3">AI that sells AND serves</p>
              <p className="text-white/60">Connect Sentient to your backend systems. It doesn't just explain products—it checks eligibility, applies discounts, and completes purchases.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AITeam;
