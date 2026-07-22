import React, { useState } from 'react';
import { 
  MapPin, 
  Layers, 
  Sliders, 
  ShieldAlert, 
  Building, 
  Activity, 
  Compass, 
  Calendar,
  AlertTriangle,
  Info
} from 'lucide-react';
import { DistrictCrimeInfo, Language } from '../types';
import { KARNATAKA_DISTRICTS } from '../data/kspData';

interface HotspotMapProps {
  language: Language;
}

export const HotspotMap: React.FC<HotspotMapProps> = ({ language }) => {
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictCrimeInfo>(KARNATAKA_DISTRICTS[0]);
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [riskFilter, setRiskFilter] = useState<string>('ALL');
  const [showHeatmap, setShowHeatmap] = useState<boolean>(true);
  const [showBoundaries, setShowBoundaries] = useState<boolean>(true);

  // Filter districts
  const filteredDistricts = KARNATAKA_DISTRICTS.filter(
    (d) => riskFilter === 'ALL' || d.riskLevel === riskFilter
  );

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a122c] border border-cyan-500/30 p-5 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-6 h-6 text-rose-400" />
            <h2 className="text-xl font-extrabold text-white">
              {language === 'kn' ? 'ಕರ್ನಾಟಕ ಅಪರಾಧ ಹಾಟ್‌ಸ್ಪಾಟ್ ನಕ್ಷೆ' : 'Karnataka Crime Hotspot Map'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Spatial crime density clustering, police station boundaries, and predictive risk mapping.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-1.5 ${
              showHeatmap
                ? 'bg-rose-950 text-rose-300 border-rose-500/50'
                : 'bg-[#0e1c40] text-slate-400 border-slate-700'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Heatmap Overlay {showHeatmap ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={() => setShowBoundaries(!showBoundaries)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-1.5 ${
              showBoundaries
                ? 'bg-cyan-950 text-cyan-300 border-cyan-500/50'
                : 'bg-[#0e1c40] text-slate-400 border-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Station Boundaries {showBoundaries ? 'ON' : 'OFF'}</span>
          </button>

          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="bg-[#0e1c40] text-cyan-200 border border-cyan-500/30 text-xs px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="ALL">All Risk Levels</option>
            <option value="CRITICAL">Critical Risk</option>
            <option value="HIGH">High Risk</option>
            <option value="MEDIUM">Medium Risk</option>
            <option value="LOW">Low Risk</option>
          </select>
        </div>
      </div>

      {/* Main Map & Info Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SVG Interactive Karnataka Map */}
        <div className="lg:col-span-8 rounded-2xl bg-[#070e24] border border-cyan-500/30 p-6 shadow-2xl relative min-h-[520px] flex flex-col justify-between overflow-hidden">
          {/* Timeline Slider Control */}
          <div className="relative z-10 bg-[#0a132e]/90 backdrop-blur border border-cyan-500/30 p-3 rounded-xl flex items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-cyan-300 text-xs font-bold font-mono">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>TEMPORAL TIMELINE: {selectedYear}</span>
            </div>

            <div className="flex-1 flex items-center space-x-3 max-w-md">
              <span className="text-[10px] text-slate-400 font-mono">2020</span>
              <input
                type="range"
                min="2020"
                max="2026"
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <span className="text-[10px] text-cyan-300 font-mono font-bold">2026 YTD</span>
            </div>
          </div>

          {/* Map SVG Canvas */}
          <div className="relative my-auto py-6 flex items-center justify-center">
            {/* Karnataka Stylized SVG Outline */}
            <div className="relative w-full max-w-lg aspect-[4/3] bg-[#091433] rounded-3xl border border-cyan-500/30 p-4 shadow-inner flex items-center justify-center overflow-hidden">
              {/* Heatmap Glow Spots */}
              {showHeatmap && (
                <>
                  <div className="absolute top-[68%] left-[46%] w-28 h-28 bg-rose-500/30 rounded-full blur-2xl animate-pulse" />
                  <div className="absolute top-[35%] left-[28%] w-20 h-20 bg-amber-500/25 rounded-full blur-xl" />
                  <div className="absolute top-[75%] left-[18%] w-20 h-20 bg-rose-600/30 rounded-full blur-2xl" />
                </>
              )}

              {/* Station Boundary Grids */}
              {showBoundaries && (
                <svg className="absolute inset-0 w-full h-full opacity-20 stroke-cyan-400 stroke-[1]" fill="none">
                  <path d="M 50 100 Q 150 50 250 120 T 400 200 T 200 350 Z" strokeDasharray="4 4" />
                  <path d="M 120 180 L 280 220 L 320 300 L 180 280 Z" strokeDasharray="2 2" />
                </svg>
              )}

              {/* Interactive District Pins */}
              <div className="relative w-full h-full">
                {filteredDistricts.map((district) => {
                  const isSelected = selectedDistrict.id === district.id;
                  return (
                    <div
                      key={district.id}
                      onClick={() => setSelectedDistrict(district)}
                      className={`absolute cursor-pointer -translate-x-1/2 -translate-y-1/2 transition-all duration-300 group ${
                        isSelected ? 'z-30 scale-125' : 'z-10 hover:scale-110'
                      }`}
                      style={{
                        top: `${district.coords.y}%`,
                        left: `${district.coords.x}%`
                      }}
                    >
                      {/* Pulsing Pin Marker */}
                      <div className="relative flex flex-col items-center">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center shadow-lg border ${
                            district.riskLevel === 'CRITICAL'
                              ? 'bg-rose-600 text-white border-rose-300 animate-bounce'
                              : district.riskLevel === 'HIGH'
                              ? 'bg-amber-500 text-white border-amber-300'
                              : 'bg-cyan-600 text-white border-cyan-300'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5" />
                        </div>

                        <span className="mt-1 px-1.5 py-0.5 rounded bg-[#0a1128]/90 text-[9px] font-mono font-bold text-slate-200 border border-cyan-500/30 whitespace-nowrap shadow-md">
                          {district.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Map Footer Legend */}
          <div className="relative z-10 pt-3 border-t border-cyan-900/40 flex flex-wrap items-center justify-between text-xs text-slate-400">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse" />
                <span className="text-rose-300 font-bold">Critical Hotspot</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="text-amber-300 font-bold">High Density</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                <span className="text-cyan-300 font-bold">Monitored</span>
              </span>
            </div>

            <span className="font-mono text-[10px] text-cyan-400">
              Karnataka GIS Boundaries • SCRB CCTNS
            </span>
          </div>
        </div>

        {/* Selected District Info Inspector Panel */}
        <div className="lg:col-span-4 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="pb-3 border-b border-cyan-900/50 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-cyan-400" />
              <span>District Hotspot Profile</span>
            </h3>
            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
              selectedDistrict.riskLevel === 'CRITICAL'
                ? 'bg-rose-950 text-rose-300 border border-rose-500/40'
                : 'bg-amber-950 text-amber-300 border border-amber-500/40'
            }`}>
              {selectedDistrict.riskLevel} RISK
            </span>
          </div>

          {/* District Name */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#0e1c40] to-[#070e24] border border-cyan-500/30 space-y-2">
            <h4 className="text-lg font-black text-white">{selectedDistrict.name}</h4>
            <p className="text-xs font-semibold text-cyan-300">{selectedDistrict.nameKn}</p>

            <div className="pt-2 border-t border-slate-800 text-xs space-y-1 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Total FIRs:</span>
                <span className="font-bold text-white">{selectedDistrict.totalCrimes.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Active Cases:</span>
                <span className="font-bold text-amber-300">{selectedDistrict.activeCases.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Hotspot Zones:</span>
                <span className="font-bold text-rose-400">{selectedDistrict.hotspotZones} Areas</span>
              </div>
            </div>
          </div>

          {/* Additional Police Station Stats */}
          <div className="space-y-2">
            <h5 className="text-xs font-mono uppercase text-slate-400 font-bold">
              POLICE STATION & CONVICTION STATS
            </h5>

            <div className="p-3 rounded-xl bg-[#070f26] border border-slate-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Police Stations:</span>
                <span className="font-bold text-cyan-300">{selectedDistrict.policeStations} PS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Top Offense Type:</span>
                <span className="font-bold text-amber-300">{selectedDistrict.topCrimeCategory}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Conviction Rate:</span>
                <span className="font-bold text-emerald-400">{selectedDistrict.convictionRate}%</span>
              </div>
            </div>
          </div>

          {/* Action Callout */}
          <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-xs text-slate-300 space-y-2">
            <div className="flex items-center space-x-1.5 text-cyan-400 font-bold">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Recommended Patrol Deployment</span>
            </div>
            <p className="text-[11px] leading-snug">
              Increase night mobile patrol frequency in {selectedDistrict.name} hotspots between 22:00 and 04:00.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
