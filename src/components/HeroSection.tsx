import React from 'react';
import { 
  Bot, 
  BarChart3, 
  PlayCircle, 
  ShieldAlert, 
  Zap, 
  ChevronRight, 
  FileText, 
  MapPin, 
  AlertTriangle, 
  Users, 
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { NavigationTab, Language, StatisticCard } from '../types';
import { KSP_STATISTICS } from '../data/kspData';

interface HeroSectionProps {
  onNavigate: (tab: NavigationTab) => void;
  language: Language;
  onOpenDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  language,
  onOpenDemo
}) => {
  return (
    <div className="space-y-8">
      {/* Hero Banner with Holographic AI Assistant Graphic */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a1435] via-[#0d1c48] to-[#061026] border border-cyan-500/30 p-6 md:p-10 shadow-2xl shadow-cyan-950/60">
        {/* Futuristic Background Circuit Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-cyan-300 text-xs font-mono font-semibold">
              <Zap className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
              <span>KARNATAKA STATE POLICE | INTELLIGENCE ENGINE</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              CrimeSense AI
            </h1>

            <p className="text-lg md:text-2xl font-semibold bg-gradient-to-r from-cyan-300 via-blue-200 to-amber-200 bg-clip-text text-transparent">
              "Transforming Crime Investigation with Explainable Artificial Intelligence"
            </p>

            <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
              {language === 'kn'
                ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೋಲಿಸ್ (KSP) ಗಾಗಿ ಎಐ ಚಾಲಿತ ಅಪರಾಧ ವಿಶ್ಲೇಷಣೆ, ನೈಜ-ಸಮಯದ ಎಫ್‌ಐಆರ್ ನಕ್ಷೆ, ಸಿಂಡಿಕೇಟ್ ನೆಟ್‌ವರ್ಕ್ ಮತ್ತು ಪೂರ್ವಭಾವಿ ಅಪರಾಧ ಮುನ್ಸೂಚನೆ ವ್ಯವಸ್ಥೆ.'
                : 'Next-generation decision-support platform empowering 31 Karnataka Police Districts with real-time entity mapping, CCTNS record extraction, syndicate network graph, and Explainable AI (XAI) evidence trails.'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('assistant')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-600 text-white font-bold text-sm shadow-lg shadow-cyan-900/50 hover:shadow-cyan-500/30 border border-cyan-300/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-2 group"
              >
                <Bot className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
                <span>{language === 'kn' ? 'ಎಐ ತನಿಖೆ ಪ್ರಾರಂಭಿಸಿ' : 'Launch Crime Intelligence'}</span>
                <ChevronRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('analytics')}
                className="px-6 py-3 rounded-xl bg-[#0e1c40] text-cyan-200 font-semibold text-sm hover:bg-[#132657] border border-cyan-500/40 shadow-md hover:border-cyan-300 transition-all flex items-center space-x-2"
              >
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <span>{language === 'kn' ? 'ವಿಶ್ಲೇಷಣೆ ವೀಕ್ಷಿಸಿ' : 'View Analytics'}</span>
              </button>

              <button
                onClick={onOpenDemo}
                className="px-5 py-3 rounded-xl bg-amber-500/10 text-amber-300 font-semibold text-sm hover:bg-amber-500/20 border border-amber-500/40 shadow-md transition-all flex items-center space-x-2"
              >
                <PlayCircle className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>{language === 'kn' ? 'ಡೆಮೊ ನೋಡಿ' : 'Watch Demo'}</span>
              </button>
            </div>

            {/* Sub Highlights */}
            <div className="pt-4 border-t border-cyan-900/50 flex flex-wrap gap-4 text-xs text-slate-400 font-mono">
              <span className="flex items-center text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-400" /> English & Kannada Voice AI
              </span>
              <span className="flex items-center text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-400" /> XAI Reasoning Trail
              </span>
              <span className="flex items-center text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-400" /> CCTNS Live Sync
              </span>
            </div>
          </div>

          {/* Right Visual Holographic Orb Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
              {/* Outer Pulsing Radar Rings */}
              <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30 animate-[ping_3s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-blue-400/40 animate-[spin_12s_linear_infinite]" />
              <div className="absolute inset-10 rounded-full border border-cyan-300/20 animate-[spin_8s_linear_infinite_reverse]" />

              {/* Central AI Glowing Core */}
              <div className="relative z-10 w-44 h-44 rounded-full bg-gradient-to-tr from-cyan-950 via-blue-900 to-slate-900 border-2 border-cyan-400/80 shadow-[0_0_50px_rgba(6,182,212,0.5)] flex flex-col items-center justify-center text-center p-4">
                <Cpu className="w-12 h-12 text-cyan-300 animate-pulse mb-1" />
                <span className="text-xs font-mono font-bold text-cyan-200 tracking-wider">
                  KSP AI CORE
                </span>
                <span className="text-[10px] text-slate-300 font-mono">
                  Gemini 3.6 Active
                </span>
                <span className="mt-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-bold">
                  98.4% Confidence
                </span>
              </div>

              {/* Floating Orbiting Intelligence Badges */}
              <div className="absolute top-2 left-0 bg-[#0a1638]/90 border border-cyan-500/40 px-3 py-1.5 rounded-xl shadow-lg text-[11px] text-cyan-200 flex items-center space-x-1.5 animate-bounce">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                <span>84 Hotspots Map</span>
              </div>

              <div className="absolute bottom-2 right-0 bg-[#0a1638]/90 border border-amber-500/40 px-3 py-1.5 rounded-xl shadow-lg text-[11px] text-amber-200 flex items-center space-x-1.5">
                <Users className="w-3.5 h-3.5 text-amber-400" />
                <span>Syndicate Matrix</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {KSP_STATISTICS.map((stat, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-xl bg-gradient-to-b from-[#0c183a] to-[#071026] border border-cyan-500/20 hover:border-cyan-400/60 p-4 transition-all hover:shadow-xl hover:shadow-cyan-950/50"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold truncate">
                {stat.badgeText}
              </span>
              <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${
                stat.category === 'alert'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
              }`}>
                {stat.change}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-white group-hover:text-cyan-300 transition-colors">
                {stat.value}
              </h3>
              <p className="text-xs font-semibold text-cyan-100/90 leading-tight">
                {language === 'kn' ? stat.titleKn : stat.title}
              </p>
              <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
                {stat.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Launch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div 
          onClick={() => onNavigate('assistant')}
          className="cursor-pointer group p-5 rounded-2xl bg-[#0b1739] border border-cyan-500/30 hover:border-cyan-400 transition-all hover:shadow-xl hover:scale-[1.01]"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-cyan-300">
                {language === 'kn' ? 'ಎಐ ಸಂಭಾಷಣಾ ತನಿಖಾಧಿಕಾರಿ' : 'Conversational AI Intelligence'}
              </h3>
              <p className="text-xs text-slate-400">ChatGPT-style Security Copilot</p>
            </div>
          </div>
          <p className="text-xs text-slate-300 mb-4 leading-relaxed">
            Query CCTNS records in English or Kannada with voice input, cross-FIR correlation, and instant XAI reasoning logs.
          </p>
          <span className="text-xs font-bold text-cyan-400 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
            <span>Ask Assistant</span>
            <ChevronRight className="w-4 h-4" />
          </span>
        </div>

        <div 
          onClick={() => onNavigate('network')}
          className="cursor-pointer group p-5 rounded-2xl bg-[#0b1739] border border-amber-500/30 hover:border-amber-400 transition-all hover:shadow-xl hover:scale-[1.01]"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-amber-300">
                {language === 'kn' ? 'ಅಪರಾಧಿಗಳ ಸಿಂಡಿಕೇಟ್ ಜಾಲ' : 'Criminal Network Graph'}
              </h3>
              <p className="text-xs text-slate-400">Interactive Entity Visualizer</p>
            </div>
          </div>
          <p className="text-xs text-slate-300 mb-4 leading-relaxed">
            Explore interconnected links between suspects, vehicles, burner phones, bank accounts, and Karnataka crime syndicates.
          </p>
          <span className="text-xs font-bold text-amber-400 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
            <span>Explore Syndicates</span>
            <ChevronRight className="w-4 h-4" />
          </span>
        </div>

        <div 
          onClick={() => onNavigate('hotspots')}
          className="cursor-pointer group p-5 rounded-2xl bg-[#0b1739] border border-rose-500/30 hover:border-rose-400 transition-all hover:shadow-xl hover:scale-[1.01]"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-3 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-rose-300">
                {language === 'kn' ? 'ಕರ್ನಾಟಕ ಅಪರಾಧ ಹಾಟ್‌ಸ್ಪಾಟ್ ನಕ್ಷೆ' : 'Hotspot Density Map'}
              </h3>
              <p className="text-xs text-slate-400">Spatial Heatmaps & Boundaries</p>
            </div>
          </div>
          <p className="text-xs text-slate-300 mb-4 leading-relaxed">
            Filter 31 Karnataka police districts with temporal timeline sliders, crime density overlays, and station boundaries.
          </p>
          <span className="text-xs font-bold text-rose-400 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
            <span>Open Map</span>
            <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </div>
  );
};
