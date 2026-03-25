"use client";

import React from "react";
import { motion } from "framer-motion";
import { PhoneIncoming, TrendingUp, Megaphone, Target } from "lucide-react";

const featuresData = [
  {
    icon: <PhoneIncoming size={32} />,
    title: "Inbound Support",
    description: "Handle customer inquiries 24/7. Answer questions, resolve issues, process transactions—without wait times."
  },
  {
    icon: <TrendingUp size={32} />,
    title: "Sales & Lead Qualification",
    description: "Engage prospects, qualify leads, present offers, and close deals. Your AI sales rep that never sleeps."
  },
  {
    icon: <Megaphone size={32} />,
    title: "Outbound Campaigns",
    description: "Run proactive campaigns at scale. Collections, renewals, promotions, surveys—personalized to each customer."
  },
  {
    icon: <Target size={32} />,
    title: "Customer Retention",
    description: "Identify at-risk customers and win them back. Proactive outreach with personalized save offers."
  }
];

const FeaturesGrid = () => {
  return (
    <section className="py-32 relative z-10 bg-transparent" id="features">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-[#39FF14] text-sm font-bold tracking-widest uppercase mb-4">Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white">What Can Sentient Do?</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuresData.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="p-10 rounded-3xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] hover:border-[#39FF14]/50 transition-all duration-300 group hover:shadow-[0_10px_40px_-10px_rgba(57,255,20,0.2)]"
            >
              <div className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center text-white mb-8 group-hover:text-[#39FF14] group-hover:border-[#39FF14]/50 transition-colors shadow-lg">
                {feature.icon}
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">{feature.title}</h4>
              <p className="text-white/60 text-lg leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
