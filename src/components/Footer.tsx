import React from 'react';
import { ShieldAlert, Lock, Mail, Phone, ExternalLink } from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  return (
    <footer className="bg-[#050a18] border-t border-cyan-500/20 text-slate-400 py-8 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-xs">
        {/* Col 1: KSP Branding */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-sm">Karnataka State Police (KSP)</h3>
              <p className="text-[10px] text-cyan-300">ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್</p>
            </div>
          </div>
          <p className="text-slate-400 leading-relaxed">
            CrimeSense AI – Official Conversational AI & Crime Analytics Intelligence Platform built for Karnataka Police Headquarters, Bengaluru.
          </p>
        </div>

        {/* Col 2: Navigation Links */}
        <div className="space-y-2">
          <h4 className="font-mono text-cyan-300 font-bold uppercase text-[11px]">PLATFORM MODULES</h4>
          <ul className="space-y-1.5 text-slate-300">
            <li><a href="#assistant" className="hover:text-cyan-400">AI Conversational Copilot</a></li>
            <li><a href="#analytics" className="hover:text-cyan-400">Crime Analytics Dashboard</a></li>
            <li><a href="#network" className="hover:text-cyan-400">Syndicate Network Graph</a></li>
            <li><a href="#hotspots" className="hover:text-cyan-400">Karnataka Hotspot Map</a></li>
          </ul>
        </div>

        {/* Col 3: Legal & Security */}
        <div className="space-y-2">
          <h4 className="font-mono text-cyan-300 font-bold uppercase text-[11px]">GOVERNANCE & PRIVACY</h4>
          <ul className="space-y-1.5 text-slate-300">
            <li className="flex items-center space-x-1">
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>Section 43A IT Act Compliance</span>
            </li>
            <li><span>CCTNS Data Encryption Rules</span></li>
            <li><span>Zero-Trust Persona Access Control</span></li>
            <li><span>SIH 2026 Hackathon Demonstration</span></li>
          </ul>
        </div>

        {/* Col 4: Contact HQ */}
        <div className="space-y-2">
          <h4 className="font-mono text-cyan-300 font-bold uppercase text-[11px]">HEADQUARTERS CONTACT</h4>
          <p className="text-slate-300">Director General & Inspector General of Police (DG & IGP)</p>
          <p className="text-slate-400">Nrupatunga Road, Bengaluru, Karnataka 560001</p>
          <p className="flex items-center space-x-1 text-cyan-300 pt-1 font-mono">
            <Phone className="w-3 h-3 mr-1" /> Emergency Helpline: 112 / 100
          </p>
        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500 gap-4">
        <p>© 2026 Karnataka State Police (KSP). All rights reserved.</p>
        <div className="flex items-center space-x-4">
          <span className="text-emerald-400">SECURITY: CONFIDENTIAL // KSP INTERNAL USE ONLY</span>
        </div>
      </div>
    </footer>
  );
};
