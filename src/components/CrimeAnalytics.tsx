import React, { useState } from 'react';
import { 
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { BarChart3, Filter, Shield, AlertTriangle, TrendingUp, Download } from 'lucide-react';
import { Language } from '../types';
import { CHART_TREND_DATA, KARNATAKA_DISTRICTS, DEMOGRAPHIC_VICTIMS, DEMOGRAPHIC_ACCUSED } from '../data/kspData';

interface CrimeAnalyticsProps {
  language: Language;
}

export const CrimeAnalytics: React.FC<CrimeAnalyticsProps> = ({ language }) => {
  const [selectedDistrictFilter, setSelectedDistrictFilter] = useState<string>('ALL');

  const CATEGORY_PIE = [
    { name: 'Cyber & Online Scams', value: 34, color: '#06b6d4' },
    { name: 'Property & Burglary', value: 28, color: '#f59e0b' },
    { name: 'Violent & Assault', value: 16, color: '#f43f5e' },
    { name: 'Financial Fraud & Hawala', value: 14, color: '#a855f7' },
    { name: 'Border Smuggling', value: 8, color: '#3b82f6' },
  ];

  const MONTHLY_DISTRIBUTION = [
    { month: 'Jan', Cases: 1120, Resolved: 890 },
    { month: 'Feb', Cases: 1240, Resolved: 980 },
    { month: 'Mar', Cases: 1350, Resolved: 1020 },
    { month: 'Apr', Cases: 1190, Resolved: 940 },
    { month: 'May', Cases: 1480, Resolved: 1100 },
    { month: 'Jun', Cases: 1620, Resolved: 1210 },
    { month: 'Jul', Cases: 1540, Resolved: 1180 },
  ];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a122c] border border-cyan-500/30 p-5 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold text-white">
              {language === 'kn' ? 'ಕರ್ನಾಟಕ ಅಪರಾಧ ವಿಶ್ಲೇಷಣೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Statewide Crime Analytics Dashboard'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time analytics synthesized from 31 Karnataka Police Ranges & SCRB Database.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-[#0e1c40] px-3 py-1.5 rounded-xl border border-cyan-500/30 text-xs">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-300 font-medium">District Filter:</span>
            <select
              value={selectedDistrictFilter}
              onChange={(e) => setSelectedDistrictFilter(e.target.value)}
              className="bg-transparent text-cyan-300 font-bold focus:outline-none"
            >
              <option value="ALL" className="bg-[#0e1c40]">All Karnataka Districts</option>
              {KARNATAKA_DISTRICTS.map((d) => (
                <option key={d.id} value={d.name} className="bg-[#0e1c40]">{d.name}</option>
              ))}
            </select>
          </div>

          <button className="px-3 py-1.5 rounded-xl bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-200 text-xs font-bold flex items-center space-x-1.5 transition-all">
            <Download className="w-3.5 h-3.5" />
            <span>Export Analytics</span>
          </button>
        </div>
      </div>

      {/* Row 1: 5-Year Crime Trends Chart & Crime Categories Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 5-Year Crime Trends */}
        <div className="lg:col-span-8 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-cyan-900/40">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <span>5-Year Crime Trends (2021 - 2026 YTD)</span>
              </h3>
              <p className="text-[11px] text-slate-400">Noticeable surge in Cyber Crime vs decline in violent offenses</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
              SCRB Trend Model
            </span>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_TREND_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="cyberColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="propColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#06b6d4', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="CyberCrimes" stroke="#06b6d4" fillOpacity={1} fill="url(#cyberColor)" name="Cyber Crimes" />
                <Area type="monotone" dataKey="PropertyCrimes" stroke="#f59e0b" fillOpacity={1} fill="url(#propColor)" name="Property Crimes" />
                <Line type="monotone" dataKey="ViolentCrimes" stroke="#f43f5e" strokeWidth={2} name="Violent Crimes" />
                <Line type="monotone" dataKey="FinancialFrauds" stroke="#a855f7" strokeWidth={2} name="Financial Frauds" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Crime Categories Donut */}
        <div className="lg:col-span-4 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-xl flex flex-col justify-between">
          <div className="pb-2 border-b border-cyan-900/40">
            <h3 className="text-sm font-bold text-white">Crime Distribution by Category</h3>
            <p className="text-[11px] text-slate-400">Percentage share of overall FIR registrations</p>
          </div>

          <div className="h-52 w-full my-auto">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CATEGORY_PIE}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {CATEGORY_PIE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#06b6d4', borderRadius: '8px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs font-medium pt-2 border-t border-slate-800">
            {CATEGORY_PIE.map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-300">{cat.name}</span>
                </span>
                <span className="font-bold text-white">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Crimes by District Bar Chart & Conviction / Clearance Rates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Crime Volume by District */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-cyan-900/40">
            <h3 className="text-sm font-bold text-white">Crime Volume by District Range</h3>
            <span className="text-[10px] text-amber-300 font-mono bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/40">
              Bengaluru Urban Leads Volume
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={KARNATAKA_DISTRICTS} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} angle={-25} textAnchor="end" />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#06b6d4', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="totalCrimes" fill="#06b6d4" name="Total FIRs" radius={[4, 4, 0, 0]} />
                <Bar dataKey="activeCases" fill="#f59e0b" name="Active Cases" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conviction Rates & Investigation Status */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-xl space-y-4">
          <div className="pb-2 border-b border-cyan-900/40">
            <h3 className="text-sm font-bold text-white">District Conviction & Clearance Matrix</h3>
            <p className="text-[11px] text-slate-400">Judicial conviction rates vs IO charge-sheet time</p>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {KARNATAKA_DISTRICTS.map((d) => (
              <div key={d.id} className="p-3 rounded-xl bg-[#0e1c40] border border-cyan-500/20 text-xs space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white">{d.name} ({d.nameKn})</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    d.convictionRate > 70
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                      : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                  }`}>
                    {d.convictionRate}% Conviction Rate
                  </span>
                </div>

                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>Active Cases: {d.activeCases}</span>
                  <span>Police Stations: {d.policeStations}</span>
                  <span className="text-cyan-300">Hotspots: {d.hotspotZones}</span>
                </div>

                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-cyan-400 h-full" style={{ width: `${d.convictionRate}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Demographics (Victim & Accused Demographics) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Victim Demographics */}
        <div className="rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-xl space-y-3">
          <div className="pb-2 border-b border-cyan-900/40">
            <h3 className="text-sm font-bold text-white">Victim Demographics by Age & Gender</h3>
            <p className="text-[11px] text-slate-400">High vulnerability recorded in 26-35 age bracket</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEMOGRAPHIC_VICTIMS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="ageGroup" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#06b6d4', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Male" fill="#38bdf8" name="Male Victims (%)" stackId="a" />
                <Bar dataKey="Female" fill="#ec4899" name="Female Victims (%)" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Accused Demographics */}
        <div className="rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-xl space-y-3">
          <div className="pb-2 border-b border-cyan-900/40">
            <h3 className="text-sm font-bold text-white">Accused Demographics Breakdown</h3>
            <p className="text-[11px] text-slate-400">52% of prime offenders fall between age 21 to 30</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEMOGRAPHIC_ACCUSED}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="ageGroup" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#06b6d4', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="Percentage" fill="#f59e0b" name="Percentage of Accused" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
