"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, Building2, Zap, Stethoscope, ShoppingBag, Landmark } from "lucide-react";

const useCases = [
  {
    id: "telecoms",
    icon: <Smartphone size={24} />,
    title: "Telecoms",
    support: ["Balance and usage inquiries", "Plan changes and troubleshooting", "SIM swap requests", "Bill payments"],
    sales: ["Upgrade campaigns", "Bundle offers", "Device financing", "CVM offer conversions"],
    metric: "MTN Nigeria: 40% cost reduction, 85% FCR, 23% campaign conversion rate"
  },
  {
    id: "banking",
    icon: <Building2 size={24} />,
    title: "Banks & Fintech",
    support: ["Account inquiries", "Card services", "Transaction disputes"],
    sales: ["Credit card offers", "Loan origination", "Insurance cross-sell"],
    collections: ["Payment reminders", "Overdue account outreach", "Payment plan negotiation"]
  },
  {
    id: "utilities",
    icon: <Zap size={24} />,
    title: "Utilities",
    support: ["Bill inquiries", "Outage reporting", "Service requests"],
    sales: ["Plan upgrades", "Value-added services", "Prepaid top-up campaigns"],
    collections: ["Disconnection warnings", "Reconnection processing"]
  },
  {
    id: "healthcare",
    icon: <Stethoscope size={24} />,
    title: "Healthcare",
    support: ["Appointment scheduling", "Prescription refills", "Insurance verification"],
    sales: ["Health plan enrollment", "Wellness program sign-ups"],
    outreach: ["Appointment reminders", "Preventive care campaigns", "Post-care follow-ups"]
  },
  {
    id: "retail",
    icon: <ShoppingBag size={24} />,
    title: "Retail & E-Commerce",
    support: ["Order tracking", "Returns processing", "Product inquiries"],
    sales: ["Abandoned cart recovery", "Flash sale notifications"],
    retention: ["Win-back campaigns", "VIP customer outreach", "Review requests"]
  },
  {
    id: "government",
    icon: <Landmark size={24} />,
    title: "Government",
    support: ["Citizen services", "Information hotlines"],
    outreach: ["Tax payment reminders", "Census participation", "Public health campaigns"]
  }
];

const UseCases = () => {
  const [activeTab, setActiveTab] = useState(useCases[0].id);

  return (
    <section className="py-32 relative z-10 bg-black/40 backdrop-blur-sm border-t border-white/5" id="use-cases">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
           >
            <h2 className="text-[#39FF14] text-sm font-bold tracking-widest uppercase mb-4">Industries</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Built for Every Vertical</h3>
           </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Tabs Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {useCases.map((uc) => (
              <button
                key={uc.id}
                onClick={() => setActiveTab(uc.id)}
                className={`flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                  activeTab === uc.id 
                    ? "bg-[#39FF14]/10 border border-[#39FF14]/30 text-white shadow-[0_0_20px_rgba(57,255,20,0.1)]" 
                    : "bg-transparent border border-transparent text-white/50 hover:bg-white/5 hover:text-white"
                }`}
              >
                <div className={`${activeTab === uc.id ? "text-[#39FF14]" : "text-white/40"}`}>
                  {uc.icon}
                </div>
                <span className="font-semibold text-lg tracking-tight">{uc.title}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {useCases.map((uc) => (
                uc.id === activeTab && (
                  <motion.div
                    key={uc.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-black border border-white/10 rounded-3xl p-10 h-full flex flex-col"
                  >
                    <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/5">
                      <div className="w-16 h-16 rounded-2xl bg-[#39FF14]/20 flex items-center justify-center text-[#39FF14] border border-[#39FF14]/30">
                        {uc.icon}
                      </div>
                      <h4 className="text-3xl font-bold text-white">{uc.title}</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 flex-1">
                      {uc.support && (
                        <div>
                          <h5 className="text-[#39FF14] font-bold text-sm tracking-widest uppercase mb-4">Support</h5>
                          <ul className="flex flex-col gap-3">
                            {uc.support.map((item, i) => (
                              <li key={i} className="text-white/70 flex items-start gap-2">
                                <span className="text-[#39FF14] mt-1 text-xs">◆</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {uc.sales && (
                        <div>
                          <h5 className="text-white font-bold text-sm tracking-widest uppercase mb-4 opacity-60">Sales & Pipeline</h5>
                          <ul className="flex flex-col gap-3">
                            {uc.sales.map((item, i) => (
                              <li key={i} className="text-white/70 flex items-start gap-2">
                                <span className="text-white/30 mt-1 text-xs">◆</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {(uc.collections || uc.outreach || uc.retention) && (
                        <div>
                          <h5 className="text-white font-bold text-sm tracking-widest uppercase mb-4 opacity-60">
                            {uc.collections ? "Collections" : uc.outreach ? "Outreach" : "Retention"}
                          </h5>
                          <ul className="flex flex-col gap-3">
                            {(uc.collections || uc.outreach || uc.retention || []).map((item, i) => (
                              <li key={i} className="text-white/70 flex items-start gap-2">
                                <span className="text-white/30 mt-1 text-xs">◆</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {uc.metric && (
                      <div className="mt-10 p-5 rounded-2xl bg-[#39FF14]/5 border border-[#39FF14]/20 border-dashed">
                        <p className="text-[#39FF14] font-medium text-center italic">"{uc.metric}"</p>
                      </div>
                    )}
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
