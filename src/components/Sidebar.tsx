import React from 'react';
import { 
  Home, 
  Bot, 
  BarChart3, 
  Network, 
  MapPin, 
  DollarSign, 
  TrendingUp, 
  UserSearch, 
  Cpu, 
  ShieldCheck, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { NavigationTab, Language } from '../types';

interface SidebarProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  language: Language;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  language,
  mobileMenuOpen,
  setMobileMenuOpen
}) => {
  const navItems = [
    {
      id: 'home' as NavigationTab,
      label: 'Home',
      labelKn: 'ಮುಖ್ಯ ಪುಟ',
      icon: Home,
      badge: 'Overview'
    },
    {
      id: 'assistant' as NavigationTab,
      label: 'AI Assistant',
      labelKn: 'ಎಐ ಸಹಾಯಕ',
      icon: Bot,
      badge: 'Gemini Copilot',
      highlight: true
    },
    {
      id: 'analytics' as NavigationTab,
      label: 'Crime Analytics',
      labelKn: 'ಅಪರಾಧ ವಿಶ್ಲೇಷಣೆ',
      icon: BarChart3
    },
    {
      id: 'network' as NavigationTab,
      label: 'Criminal Network',
      labelKn: 'ಅಪರಾಧಿ ಜಾಲ',
      icon: Network,
      badge: 'Syndicate Graph'
    },
    {
      id: 'hotspots' as NavigationTab,
      label: 'Hotspot Map',
      labelKn: 'ಹಾಟ್‌ಸ್ಪಾಟ್ ನಕ್ಷೆ',
      icon: MapPin,
      badge: 'Karnataka'
    },
    {
      id: 'financial' as NavigationTab,
      label: 'Financial Crime',
      labelKn: 'ಆರ್ಥಿಕ ಅಪರಾಧ',
      icon: DollarSign,
      badge: 'Money Flow'
    },
    {
      id: 'forecasting' as NavigationTab,
      label: 'Crime Forecasting',
      labelKn: 'ಅಪರಾಧ ಮುನ್ಸೂಚನೆ',
      icon: TrendingUp,
      badge: 'AI Predict'
    },
    {
      id: 'profiling' as NavigationTab,
      label: 'Investigator Support',
      labelKn: 'ತನಿಖಾಧಿಕಾರಿ ನೆರವು',
      icon: UserSearch,
      badge: 'MO & Profiling'
    },
    {
      id: 'xai' as NavigationTab,
      label: 'Explainable AI',
      labelKn: 'ವಿವರಣಾತ್ಮಕ ಎಐ (XAI)',
      icon: Cpu,
      badge: 'Evidence Trail'
    },
    {
      id: 'admin' as NavigationTab,
      label: 'Admin & Audit',
      labelKn: 'ಆಡಳಿತ ಮತ್ತು ಪರಿಶೋಧನೆ',
      icon: ShieldCheck
    }
  ];

  const handleSelect = (id: NavigationTab) => {
    onTabChange(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[#091026] border-r border-cyan-500/20 text-slate-300 min-h-[calc(100vh-65px)] p-3 space-y-1 select-none">
        <div className="px-3 py-2 text-[10px] font-mono tracking-wider uppercase text-cyan-400 font-semibold border-b border-cyan-900/40 mb-2 flex items-center justify-between">
          <span>INVESTIGATION MODULES</span>
          <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-950 via-blue-950 to-slate-900 text-white font-semibold border border-cyan-500/50 shadow-md shadow-cyan-950/80'
                    : 'text-slate-300 hover:bg-[#0e1a3d] hover:text-cyan-200 border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-1.5 rounded-lg ${isActive ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800/60 text-slate-400 group-hover:text-cyan-300'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="truncate">
                    {language === 'kn' ? item.labelKn : item.label}
                  </span>
                </div>

                <div className="flex items-center space-x-1.5">
                  {item.badge && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-mono ${
                      item.highlight 
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold' 
                        : isActive
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                          : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />}
                </div>
              </button>
            );
          })}
        </nav>

        {/* System Node Badge */}
        <div className="mt-auto p-3 rounded-xl bg-gradient-to-b from-[#0e1b3d] to-[#070d21] border border-cyan-500/30 text-xs">
          <div className="flex items-center space-x-2 text-cyan-400 font-bold mb-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-[11px]">KSP AI Node #881-A</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-snug">
            {language === 'kn'
              ? 'ಕರ್ನಾಟಕ ಪೊಲೀಸ್ ಇಲಾಖೆ ತನಿಖಾ ನೆರವು ಜಾಲ.'
              : 'Encrypted CCTNS node. Powered by Gemini 3.6 Explainable AI.'}
          </p>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex">
          <div className="w-72 bg-[#0a1128] border-r border-cyan-500/30 p-4 flex flex-col space-y-2 text-white h-full overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-cyan-900/40">
              <span className="text-sm font-bold text-cyan-400">Navigation Menu</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-300"
              >
                ✕
              </button>
            </div>

            <nav className="space-y-1.5 py-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-medium ${
                      isActive
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 font-bold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span>{language === 'kn' ? item.labelKn : item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
