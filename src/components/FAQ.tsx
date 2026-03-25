"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";

const faqs = [
  { q: "Can Sentient handle both support and sales?", a: "Yes. The same platform handles inbound support calls and outbound sales campaigns. You can even have conversations that start as support and end with a sale." },
  { q: "How does outbound calling work?", a: "Upload your contact list, define your campaign script and offers, set timing rules, and launch. Sentient makes the calls, handles conversations, and logs outcomes." },
  { q: "Can AI really close sales?", a: "For transactional sales (bundles, subscriptions, simple products)—absolutely. For complex B2B sales, Sentient qualifies leads and books meetings with your human team." },
  { q: "What about compliance for outbound?", a: "Built-in DNC list management, call recording, consent tracking, and time-of-day restrictions. We help you stay compliant." },
  { q: "What languages do you support?", a: "Hausa, Yoruba, Igbo, Swahili, Zulu, Amharic, Arabic, French, Portuguese, English. More coming quarterly." }
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-32 relative z-10 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div>
              <h2 className="text-[#39FF14] text-sm font-bold tracking-widest uppercase mb-4">FAQ</h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Frequently Asked <br/>Questions</h3>
              <p className="text-white/50 text-xl max-w-md">Everything you need to know about implementing Voice and Avatar AI for your brand.</p>
            </div>
            
            <div className="hidden lg:block bg-white/[0.03] border border-white/10 rounded-3xl p-10 mt-12">
              <h4 className="text-2xl font-bold text-white mb-4">Ready to build your AI team?</h4>
              <p className="text-white/60 mb-8">Deploy agents that speak your native languages in days.</p>
              <div className="flex flex-col gap-4">
                <a href="#demo" className="w-full py-4 rounded-xl bg-[#39FF14] text-black font-bold flex justify-center items-center gap-2 hover:bg-white transition-colors">
                  Launch Demo
                </a>
                <a href="#call" className="w-full py-4 rounded-xl border border-white/20 text-white font-bold flex justify-center items-center gap-2 hover:bg-white/5 transition-colors">
                  Schedule a Call
                </a>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border-b border-white/10"
              >
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full text-left py-8 flex justify-between items-center gap-6 group focus:outline-none"
                >
                  <span className={`text-xl font-medium transition-all duration-300 group-hover:translate-x-2 ${openIdx === i ? 'text-[#39FF14] translate-x-2' : 'text-white group-hover:text-white/80'}`}>{faq.q}</span>
                  <span className="shrink-0 text-white/50 group-hover:text-white transition-colors">
                    {openIdx === i ? <Minus size={24} /> : <Plus size={24} />}
                  </span>
                </button>
                <AnimatePresence>
                  {openIdx === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-white/60 text-lg leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
            
            {/* Mobile CTA */}
            <div className="lg:hidden mt-20 p-8 rounded-3xl border border-[#39FF14]/30 bg-[#39FF14]/5 text-center">
               <h4 className="text-2xl font-bold text-white mb-2">Ready to start?</h4>
               <a href="#demo" className="mt-6 w-full py-4 rounded-xl bg-[#39FF14] text-black font-bold flex justify-center items-center gap-2 transition-colors">
                  Launch Live Demo <ArrowRight size={20} />
               </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
