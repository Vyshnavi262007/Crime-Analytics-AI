import React, { useState } from 'react';
import { 
  Cpu, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  GitCommit, 
  Search, 
  Sparkles, 
  AlertTriangle,
  Lock,
  BarChart2
} from 'lucide-react';
import { Language } from '../types';

interface ExplainableAiProps {
  language: Language;
}

export const ExplainableAi: React.FC<ExplainableAiProps> = ({ language }) => {
  const [activeQueryIndex, setActiveQueryIndex] = useState<number>(0);

  const DEMO_XAI_CASES = [
    {
      title: 'Whitefield Bank Lock Breach (FIR #KSP-2026-89412)',
      confidence: 96.2,
      sources: [
        'CCTNS FIR Archive (Whitefield PS)',
        'Bengaluru Traffic Police CCTV Feed (Silk Board Junction)',
        'Cellular CDR Tower Dump #MOB-9845012399',
        'National Fastag Toll Matrix (Attibele Plaza)'
      ],
      evidenceTrail: [
        { step: '01', title: 'Spatial Entity Extraction', desc: 'Identified signal jammer frequencies operating near Koramangala 4th block.' },
        { step: '02', title: 'Vehicle Plate Matching', desc: 'Cross-matched KA-01-MJ-9912 moving past Attibele Toll within 18 minutes of breach.' },
        { step: '03', title: 'Modus Operandi Similarity', desc: 'Calculated 92% structural MO overlap with Nagaraj "Snake" Gowda burglaries.' },
        { step: '04', title: 'XAI Confidence Bounds', desc: 'Synthesized 96.2% confidence score with zero hallucination constraints.' }
      ],
      reasoningGraph: [
        { from: 'CCTV Feed', to: 'License Plate Match', weight: 'High (98%)' },
        { from: 'CDR Tower Log', to: 'Burner SIM Correlation', weight: 'High (94%)' },
        { from: 'Pawn Shop Wire', to: 'Hawala Beneficiary A/C', weight: 'Medium (88%)' }
      ]
    },
    {
      title: 'Mysuru Cyber Phishing Scam (FIR #KSP-2026-78102)',
      confidence: 94.8,
      sources: [
        'Cyber Crime Incident Database (CCID Karnataka)',
        'HDFC & ICICI Bank API Anti-Fraud Feed',
        'Telegram Crypto Fraud Channel Logs'
      ],
      evidenceTrail: [
        { step: '01', title: 'APK Malware Analysis', desc: 'Decompiled malicious banking APK distributed via WhatsApp numbers.' },
        { step: '02', title: 'Mule Account Trace', desc: 'Identified ₹ 1.12 Crore transferred through Karnataka Bank A/C #884102.' },
        { step: '03', title: 'Suspect Profiling', desc: 'Linked digital footprint to Shahid "Cipher" Ahmed (HSR Layout).' }
      ],
      reasoningGraph: [
        { from: 'Phishing APK', to: 'Mule Account HDFC-88200192', weight: 'High (97%)' },
        { from: 'IP Address 10.142.8.45', to: 'Telegram Cyber Admin', weight: 'High (92%)' }
      ]
    }
  ];

  const activeCase = DEMO_XAI_CASES[activeQueryIndex];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a122c] border border-cyan-500/30 p-5 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <Cpu className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-extrabold text-white">
              {language === 'kn' ? 'ವಿವರಣಾತ್ಮಕ ಎಐ (Explainable AI) ಸಾಕ್ಷ್ಯ ಮತ್ತು ತರ್ಕ ಪ್ರಕ್ರಿಯೆ' : 'Explainable AI (XAI) Reasoning & Evidence Audit'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete transparency model providing source citations, step-by-step evidence trails, and confidence bounds for judicial scrutiny.
          </p>
        </div>

        <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-3 py-1.5 rounded-xl border border-emerald-500/40 font-bold">
          Zero Hallucination Shield Active
        </span>
      </div>

      {/* Case Selector Tabs */}
      <div className="flex items-center space-x-3 overflow-x-auto pb-1">
        {DEMO_XAI_CASES.map((c, idx) => (
          <button
            key={idx}
            onClick={() => setActiveQueryIndex(idx)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap ${
              activeQueryIndex === idx
                ? 'bg-gradient-to-r from-cyan-950 to-blue-950 border-cyan-400 text-white shadow-lg'
                : 'bg-[#0a122c] border-slate-800 text-slate-400 hover:text-cyan-200'
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>

      {/* Main XAI Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Step-by-Step Evidence Trail */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="pb-3 border-b border-cyan-900/50 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <GitCommit className="w-4 h-4 text-cyan-400" />
              <span>Step-by-Step Evidence Audit Trail</span>
            </h3>
            <span className="text-xs font-mono text-emerald-400 font-bold">
              Confidence: {activeCase.confidence}%
            </span>
          </div>

          <div className="space-y-3">
            {activeCase.evidenceTrail.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#0e1c40] border border-cyan-500/20 text-xs space-y-1 relative"
              >
                <div className="flex items-center space-x-2 text-cyan-300 font-mono font-bold">
                  <span className="w-6 h-6 rounded-lg bg-cyan-950 border border-cyan-400 text-cyan-200 flex items-center justify-center text-[10px]">
                    {item.step}
                  </span>
                  <span>{item.title}</span>
                </div>
                <p className="text-slate-200 text-xs pl-8 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sources & Graph Logic Inspector */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-5">
          <div className="pb-3 border-b border-cyan-900/50 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Source Verification Matrix</span>
            </h3>
            <span className="text-[10px] text-cyan-300 font-mono">100% CCTNS Verified</span>
          </div>

          {/* Sources List */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase text-slate-400 font-bold block">
              PRIMARY DATA SOURCES USED:
            </span>
            <div className="space-y-1.5">
              {activeCase.sources.map((src, sIdx) => (
                <div
                  key={sIdx}
                  className="p-2.5 rounded-xl bg-[#070f26] border border-slate-800 text-xs text-cyan-200 font-mono flex items-center justify-between"
                >
                  <span className="truncate">{src}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                </div>
              ))}
            </div>
          </div>

          {/* Reasoning Flowchart Connections */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <span className="text-xs font-mono uppercase text-slate-400 font-bold block">
              LOGICAL INFERENCE WEIGHTS:
            </span>
            <div className="space-y-1.5 font-mono text-xs">
              {activeCase.reasoningGraph.map((link, lIdx) => (
                <div
                  key={lIdx}
                  className="p-2.5 rounded-xl bg-[#0e1c40] border border-cyan-500/20 text-slate-300 space-y-1"
                >
                  <div className="flex justify-between font-bold text-white">
                    <span>{link.from} → {link.to}</span>
                    <span className="text-emerald-400 text-[10px]">{link.weight}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
