import React from 'react';
import { 
  ShieldAlert, 
  Globe, 
  UserCheck, 
  Bell, 
  Search, 
  Radio, 
  ChevronDown, 
  Menu, 
  X,
  Lock
} from 'lucide-react';
import { Role, Language } from '../types';

interface HeaderProps {
  currentRole: Role;
  onRoleChange: (role: Role) => void;
  language: Language;
  onLanguageToggle: () => void;
  onQuickSearch: (query: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onOpenDemo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onRoleChange,
  language,
  onLanguageToggle,
  onQuickSearch,
  mobileMenuOpen,
  setMobileMenuOpen,
  onOpenDemo
}) => {
  const [searchVal, setSearchVal] = React.useState('');
  const [roleDropdown, setRoleDropdown] = React.useState(false);

  const rolesList: Role[] = [
    'Investigator',
    'Crime Analyst',
    'Supervisor',
    'Policymaker',
    'System Administrator'
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      onQuickSearch(searchVal.trim());
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0a1128]/90 backdrop-blur-md border-b border-cyan-500/20 text-white shadow-xl">
      {/* Top Security Banner */}
      <div className="bg-[#050a18] px-4 py-1 text-xs border-b border-blue-900/40 flex items-center justify-between text-slate-300">
        <div className="flex items-center space-x-3 overflow-hidden">
          <span className="flex items-center text-cyan-400 font-semibold uppercase tracking-wider text-[11px] bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
            <Radio className="w-3 h-3 mr-1 animate-pulse text-cyan-400" />
            LIVE KSP INTEL FEED
          </span>
          <p className="truncate text-slate-300">
            {language === 'kn'
              ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ | ಎಐ ತನಿಖಾ ಜಾಲ | ಸಿಎಸ್‌ಟಿಎನ್‌ಎಸ್ ಡೇಟಾಬೇಸ್ ಸಕ್ರಿಯ'
              : 'KARNATAKA STATE POLICE | CrimeSense AI Platform v3.4 | CCTNS Encrypted Node #881'}
          </p>
        </div>
        <div className="hidden md:flex items-center space-x-4 font-mono text-[11px]">
          <span className="text-emerald-400 flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1.5" />
            SYSTEMS: SECURE
          </span>
          <span className="text-slate-400 border-l border-slate-700 pl-3 flex items-center">
            <Lock className="w-3 h-3 mr-1 text-cyan-400" />
            SIH 2026 DEMO MODE
          </span>
        </div>
      </div>

      {/* Main Header Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Left Branding */}
        <div className="flex items-center space-x-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-blue-900 via-slate-900 to-cyan-950 border border-cyan-500/40 shadow-lg shadow-cyan-950/50">
            <ShieldAlert className="w-6 h-6 text-cyan-400" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-[#0a1128] animate-pulse" />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                CrimeSense AI
              </h1>
              <span className="bg-amber-500/20 text-amber-300 text-[10px] font-mono px-2 py-0.5 rounded border border-amber-500/40 font-bold">
                KSP GOV
              </span>
            </div>
            <p className="text-[11px] text-cyan-300/80 font-medium">
              {language === 'kn' ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ ಅಪರಾಧ ವಿಶ್ಲೇಷಣಾ ವೇದಿಕೆ' : 'Karnataka State Police Analytics Platform'}
            </p>
          </div>
        </div>

        {/* Search Bar - Desktop */}
        <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder={language === 'kn' ? 'ಎಫ್‌ಐಆರ್, ಶಂಕಿತ, ಫೋನ್ ಅಥವಾ ವಾಹನ ಸಂಖ್ಯೆ ಹುಡುಕಿ...' : 'Search FIR, Suspect, Phone, or Vehicle No...'}
              className="w-full bg-[#0d1838]/80 text-sm text-white placeholder-slate-400 pl-10 pr-4 py-2 rounded-xl border border-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </form>

        {/* Right Controls */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Watch Demo Trigger */}
          <button
            onClick={onOpenDemo}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-md shadow-cyan-900/30 border border-cyan-400/30 transition-all flex items-center space-x-1.5"
          >
            <Radio className="w-3.5 h-3.5 text-amber-300 animate-spin" />
            <span>{language === 'kn' ? 'ಡೆಮೊ ನೋಡಿ' : 'Watch Demo'}</span>
          </button>

          {/* Language Toggle */}
          <button
            onClick={onLanguageToggle}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#0d1838] border border-cyan-500/30 text-xs font-medium text-cyan-200 hover:bg-cyan-950 hover:border-cyan-400 transition-all"
            title="Toggle Language"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold">{language === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
          </button>

          {/* Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdown(!roleDropdown)}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#0d1b3e] to-[#122452] border border-cyan-500/40 text-xs text-white hover:border-cyan-300 transition-all shadow-sm"
            >
              <UserCheck className="w-3.5 h-3.5 text-amber-400" />
              <div className="text-left">
                <span className="block text-[10px] text-slate-400 leading-none">Role Access</span>
                <span className="font-semibold text-cyan-200">{currentRole}</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {roleDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-[#0c1633] border border-cyan-500/40 rounded-xl shadow-2xl py-2 z-50 text-xs">
                <div className="px-3 py-1 border-b border-slate-800 text-[10px] text-slate-400 uppercase font-mono">
                  Switch Active Persona
                </div>
                {rolesList.map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      onRoleChange(role);
                      setRoleDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-cyan-950/60 ${
                      currentRole === role ? 'text-cyan-400 font-bold bg-cyan-950/80 border-l-2 border-cyan-400' : 'text-slate-300'
                    }`}
                  >
                    <span>{role}</span>
                    {currentRole === role && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Alert Bell */}
          <div className="relative p-2 rounded-lg bg-[#0d1838] border border-cyan-500/30 text-cyan-300 hover:text-white cursor-pointer">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full animate-ping" />
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            onClick={onLanguageToggle}
            className="p-2 rounded-lg bg-[#0d1838] border border-cyan-500/30 text-xs font-bold text-cyan-300"
          >
            {language === 'en' ? 'ಕನ್ನಡ' : 'EN'}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#0d1838] border border-cyan-500/30 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
