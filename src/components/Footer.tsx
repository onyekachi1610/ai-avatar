import React from "react";
import { Twitter, Linkedin, Youtube, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-transparent border-t border-white/5 pt-20 pb-10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="font-bold text-2xl tracking-tighter text-white">Sentient</div>
              <div className="text-xs text-white/50 mb-0.5">by Unotelos</div>
            </div>
            <p className="text-white/60 mb-6 max-w-sm">
              The AI platform that speaks Africa—and sells. Meet your new customer experience team in native languages.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#39FF14] hover:text-[#39FF14] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#39FF14] hover:text-[#39FF14] transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#39FF14] hover:text-[#39FF14] transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Product</h4>
            <ul className="flex flex-col gap-3">
              {['Features', 'Pricing', 'Integrations', 'Security', 'Roadmap'].map((item) => (
                <li key={item}><a href="#" className="text-white/60 hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Solutions</h4>
            <ul className="flex flex-col gap-3">
              {['Telecoms', 'Banking', 'Utilities', 'Healthcare', 'Retail', 'Government'].map((item) => (
                <li key={item}><a href="#" className="text-white/60 hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="flex flex-col gap-3">
              {['About', 'Careers', 'Partners', 'Press', 'Contact'].map((item) => (
                <li key={item}><a href="#" className="text-white/60 hover:text-white transition-colors flex items-center gap-1 group">{item} <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
              ))}
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <p className="text-white/40 text-sm mb-4 md:mb-0">© 2026 Unotelos Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-white/40">
            <span>Lagos</span>
            <span>London</span>
            <span>Dubai</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
