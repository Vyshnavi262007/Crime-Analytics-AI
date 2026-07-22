import React, { useState } from 'react';
import { 
  UserSearch, 
  ShieldAlert, 
  Cpu, 
  FileText, 
  History, 
  AlertTriangle, 
  Sparkles, 
  CheckCircle2, 
  BookOpen, 
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { OffenderProfileData, Language } from '../types';
import { OFFENDER_PROFILES } from '../data/kspData';

interface InvestigatorSupportProps {
  language: Language;
}

export const InvestigatorSupport: React.FC<InvestigatorSupportProps> = ({ language }) => {
  const [selectedOffender, setSelectedOffender] = useState<OffenderProfileData>(OFFENDER_PROFILES[0]);
  const [caseQuery, setCaseQuery] = useState<string>('Whitefield Commercial Lock Breach with Signal Jammer deployment');
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const runDecisionSupport = async () => {
    setAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-case', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ caseId: 'CASE-2026-9921', details: caseQuery })
      });
      const data = await res.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a122c] border border-cyan-500/30 p-5 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <UserSearch className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold text-white">
              {language === 'kn' ? 'ತನಿಖಾಧಿಕಾರಿಗಳ ನಿರ್ಧಾರ ಬೆಂಬಲ ಮತ್ತು ಶಂಕಿತರ ವಿವರ' : 'Investigator Decision Support & Offender Profiling'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Offender Modus Operandi (MO), recidivism scoring, sociological risk insights, and automated case reasoning engine.
          </p>
        </div>

        <span className="text-xs font-mono text-cyan-300 bg-cyan-950 px-3 py-1.5 rounded-xl border border-cyan-500/40 font-bold">
          CCTNS Criminal Matrix v4.2
        </span>
      </div>

      {/* Offender Profile Cards Selection Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {OFFENDER_PROFILES.map((offender) => {
          const isSelected = selectedOffender.id === offender.id;
          return (
            <div
              key={offender.id}
              onClick={() => setSelectedOffender(offender)}
              className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-center space-x-4 ${
                isSelected
                  ? 'bg-gradient-to-r from-cyan-950 via-blue-950 to-slate-900 border-cyan-400 shadow-xl scale-[1.01]'
                  : 'bg-[#0a122c] border-cyan-500/20 hover:border-cyan-400/50'
              }`}
            >
              <img
                src={offender.photoUrl}
                alt={offender.name}
                className="w-16 h-16 rounded-xl object-cover border-2 border-cyan-400/60 shadow-md shrink-0"
              />

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">{offender.name} ({offender.alias})</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    offender.threatLevel === 'EXTREME'
                      ? 'bg-rose-950 text-rose-300 border border-rose-500/40'
                      : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                  }`}>
                    {offender.threatLevel} THREAT
                  </span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-1">{offender.modusOperandi}</p>

                <div className="flex items-center space-x-3 text-[11px] font-mono text-slate-400 pt-1">
                  <span>Risk: <strong className="text-amber-400">{offender.riskScore}%</strong></span>
                  <span>Recidivism Prob: <strong className="text-rose-400">{offender.recidivismProbability}%</strong></span>
                  <span>FIRs: <strong className="text-cyan-300">{offender.totalFirs}</strong></span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Selected Offender Profile Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Offender Dossier Details */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-5">
          <div className="pb-3 border-b border-cyan-900/50 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <UserCheck className="w-4 h-4 text-cyan-400" />
              <span>Full Intelligence Dossier: {selectedOffender.name}</span>
            </h3>
            <span className="text-xs font-mono text-amber-300 font-bold bg-amber-950 px-2 py-0.5 rounded border border-amber-500/40">
              Recidivism Score: {selectedOffender.recidivismProbability}%
            </span>
          </div>

          {/* Modus Operandi Box */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#0e1c40] to-[#070e24] border border-cyan-500/30 space-y-1.5">
            <span className="text-xs font-mono uppercase text-amber-300 font-bold flex items-center space-x-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>MODUS OPERANDI (MO) & BEHAVIORAL PATTERN</span>
            </span>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">{selectedOffender.modusOperandi}</p>
          </div>

          {/* Sociological Insights */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-slate-400 font-bold flex items-center space-x-1.5">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>SOCIOLOGICAL & RISK FACTOR INSIGHTS</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-[#070f26] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[10px]">EDUCATION & EMPLOYMENT</span>
                <p className="font-bold text-white">{selectedOffender.sociologicalInsights.education}</p>
                <p className="text-slate-300">{selectedOffender.sociologicalInsights.employmentStatus}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#070f26] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[10px]">ORIGIN & MIGRATION</span>
                <p className="font-bold text-cyan-300">{selectedOffender.sociologicalInsights.urbanRuralOrigin}</p>
                <p className="text-slate-300 truncate">{selectedOffender.sociologicalInsights.migrationHistory}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#070f26] border border-slate-800 space-y-1.5 text-xs">
              <span className="text-slate-400 font-mono text-[10px] block uppercase font-bold">Key Social Risk Factors:</span>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                {selectedOffender.sociologicalInsights.socialRiskFactors.map((factor, fIdx) => (
                  <li key={fIdx}>{factor}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Crime History Timeline */}
          <div className="space-y-3 pt-2 border-t border-cyan-900/40">
            <h4 className="text-xs font-mono uppercase text-slate-400 font-bold flex items-center space-x-1.5">
              <History className="w-3.5 h-3.5 text-amber-400" />
              <span>CRIME HISTORY TIMELINE</span>
            </h4>

            <div className="space-y-2">
              {selectedOffender.crimeTimeline.map((item, tIdx) => (
                <div key={tIdx} className="p-3 rounded-xl bg-[#0e1c40] border border-cyan-500/20 text-xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-amber-300">{item.firNo}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({item.year})</span>
                    </div>
                    <p className="font-bold text-white">{item.offense}</p>
                    <p className="text-[11px] text-slate-400">Location: {item.location}</p>
                  </div>

                  <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Decision Support Engine for Case Matching */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="pb-3 border-b border-cyan-900/50 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>AI Decision Support Engine</span>
            </h3>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/40">
              Case Match Engine
            </span>
          </div>

          <div className="space-y-3">
            <label className="text-xs text-slate-300 font-medium block">
              Enter Crime Incident Parameters / Narrative:
            </label>

            <textarea
              value={caseQuery}
              onChange={(e) => setCaseQuery(e.target.value)}
              rows={3}
              className="w-full bg-[#0d1838] text-xs text-white p-3 rounded-xl border border-cyan-500/30 focus:outline-none focus:border-cyan-400"
            />

            <button
              onClick={runDecisionSupport}
              disabled={analyzing}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-950/80 border border-cyan-300/30 transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              <span>{analyzing ? 'Analyzing CCTNS Archives...' : 'Generate Case Leads & XAI Summary'}</span>
            </button>
          </div>

          {analysisResult && (
            <div className="p-4 rounded-xl bg-[#070f26] border border-cyan-500/30 text-xs space-y-3 animate-fadeIn">
              <div className="flex justify-between items-center text-cyan-300 font-mono font-bold border-b border-slate-800 pb-2">
                <span>CASE MATCH SCORE</span>
                <span className="text-emerald-400">{analysisResult.confidence}%</span>
              </div>

              <p className="text-slate-200 leading-relaxed">{analysisResult.summary}</p>

              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <span className="text-amber-300 font-bold block">RECOMMENDED INVESTIGATIVE LEADS:</span>
                <ul className="list-disc list-inside space-y-1 text-slate-300 font-mono text-[11px]">
                  {analysisResult.leads?.map((lead: string, lIdx: number) => (
                    <li key={lIdx}>{lead}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
