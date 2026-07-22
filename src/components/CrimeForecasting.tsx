import React from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Zap, 
  ShieldAlert, 
  Compass, 
  Sparkles,
  Calendar,
  Users
} from 'lucide-react';
import { Language } from '../types';
import { FORECAST_DATA } from '../data/kspData';

interface CrimeForecastingProps {
  language: Language;
}

export const CrimeForecasting: React.FC<CrimeForecastingProps> = ({ language }) => {
  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a122c] border border-cyan-500/30 p-5 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold text-white">
              {language === 'kn' ? 'ಕರ್ನಾಟಕ ಅಪರಾಧ ಮುನ್ಸೂಚನೆ ಮತ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆ ಸಿಸ್ಟಮ್' : 'Predictive Crime Forecasting & Early Warning System'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Machine learning spatio-temporal risk modeling for 7-day crime surge predictions across Karnataka districts.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl text-amber-300 text-xs font-mono font-bold">
          <Zap className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>7-DAY PREDICTIVE HORIZON ACTIVE</span>
        </div>
      </div>

      {/* Forecast Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FORECAST_DATA.map((fc, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4 hover:border-cyan-400/60 transition-all"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-cyan-900/50">
              <div>
                <h3 className="text-lg font-black text-white">{fc.district}</h3>
                <span className="text-xs text-cyan-300 font-mono">Surge Risk Probability: {fc.weeklySurgeProb}%</span>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">RECOMMENDED PATROLS</span>
                <span className="text-base font-black text-amber-400 font-mono">{fc.recommendedPatrols} Police Vans</span>
              </div>
            </div>

            {/* Crime Index Progression Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">Current Crime Index: <strong className="text-white">{fc.currentCrimeIndex}</strong></span>
                <span className="text-cyan-300">Forecasted 7-Day Index: <strong className="text-amber-400">{fc.forecastedCrimeIndex}</strong></span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-400 via-amber-400 to-rose-500 h-full transition-all duration-500"
                  style={{ width: `${fc.forecastedCrimeIndex}%` }}
                />
              </div>
            </div>

            {/* Predicted Hotspot Zones */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                PREDICTED HIGH-RISK ZONES
              </span>
              <div className="flex flex-wrap gap-2">
                {fc.predictedHotspots.map((spot, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-lg bg-[#0e1c40] text-cyan-200 border border-cyan-500/30 text-xs font-mono"
                  >
                    📍 {spot}
                  </span>
                ))}
              </div>
            </div>

            {/* Gang Alert Box */}
            <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs space-y-1">
              <span className="text-amber-300 font-bold flex items-center space-x-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>Gang Intelligence Early Warning:</span>
              </span>
              <p className="text-slate-200 leading-snug">{fc.gangAlert}</p>
            </div>

            {/* Seasonal Trend */}
            <div className="p-3 rounded-xl bg-[#070f26] border border-slate-800 text-xs text-slate-300 flex items-start space-x-2">
              <Calendar className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <p><strong className="text-cyan-300">Seasonal Pattern:</strong> {fc.seasonalTrend}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
