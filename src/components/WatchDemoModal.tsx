import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ShieldAlert, 
  Bot, 
  Network, 
  MapPin, 
  Cpu, 
  CheckCircle2, 
  Radio
} from 'lucide-react';

interface WatchDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WatchDemoModal: React.FC<WatchDemoModalProps> = ({ isOpen, onClose }) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const demoSteps = [
    {
      title: '01. Conversational Querying in English & Kannada',
      desc: 'An investigator inputs voice or text: "Show burglaries in Bengaluru last month". CrimeSense AI searches 142,850 CCTNS FIRs instantly.',
      icon: Bot,
      detail: 'Query parsed in 380ms -> 4 matching burglary cases returned with XAI confidence bounds.'
    },
    {
      title: '02. Criminal Syndicate Network Analysis',
      desc: 'The AI auto-generates entity relationship graphs linking suspects, vehicles, burner phones, and Hawala accounts.',
      icon: Network,
      detail: 'Identified Shadow Ring Burglar Syndicate kingpin Nagaraj "Snake" Gowda with 96% match confidence.'
    },
    {
      title: '03. Karnataka Hotspot Spatial Heatmap',
      desc: 'Map engine clusters crime density across Bengaluru Urban, Mysuru, Hubballi, and Mangaluru police station boundaries.',
      icon: MapPin,
      detail: '84 hotspots identified; recommended patrol deployment generated for night shifts.'
    },
    {
      title: '04. Explainable AI (XAI) Evidence Trail',
      desc: 'Every AI output produces a transparent, step-by-step evidence audit trail for judicial presentation.',
      icon: Cpu,
      detail: '100% CCTNS verified with zero hallucination guarantee.'
    }
  ];

  useEffect(() => {
    let timer: any;
    if (isPlaying && isOpen) {
      timer = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % demoSteps.length);
      }, 4000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, isOpen]);

  if (!isOpen) return null;

  const CurrentStepIcon = demoSteps[activeStep].icon;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0a122c] border border-cyan-500/40 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-6 relative overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-cyan-900/50">
          <div className="flex items-center space-x-2">
            <Radio className="w-5 h-5 text-amber-400 animate-pulse" />
            <h3 className="text-base font-extrabold text-white">
              CrimeSense AI - Interactive Platform Simulation
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
          >
            ✕
          </button>
        </div>

        {/* Video Simulation Display Box */}
        <div className="relative rounded-2xl bg-gradient-to-br from-[#081028] to-[#040918] border border-cyan-500/40 p-6 min-h-[220px] flex flex-col justify-between shadow-inner">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
              SMART INDIA HACKATHON (SIH 2026) DEMO
            </span>
            <span className="text-xs font-mono text-emerald-400 flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Live Simulation Step {activeStep + 1} / 4
            </span>
          </div>

          <div className="my-4 space-y-2">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                <CurrentStepIcon className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">{demoSteps[activeStep].title}</h4>
                <p className="text-xs text-slate-300 mt-1">{demoSteps[activeStep].desc}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/30 font-mono text-xs text-cyan-200">
              ⚡ {demoSteps[activeStep].detail}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-cyan-400 h-full transition-all duration-300"
              style={{ width: `${((activeStep + 1) / demoSteps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {demoSteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveStep(idx);
                setIsPlaying(false);
              }}
              className={`p-2.5 rounded-xl border text-xs text-left transition-all ${
                activeStep === idx
                  ? 'bg-cyan-950 border-cyan-400 text-cyan-200 font-bold'
                  : 'bg-[#070f26] border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="block text-[10px] font-mono text-slate-500">Step 0{idx + 1}</span>
              <span className="truncate block">{step.title.split('.')[1]}</span>
            </button>
          ))}
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-cyan-900/40">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs flex items-center space-x-1.5"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pause Demo' : 'Play Auto Demo'}</span>
            </button>

            <button
              onClick={() => setActiveStep(0)}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              title="Restart Demo"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#0e1c40] text-cyan-200 hover:bg-cyan-950 border border-cyan-500/30 text-xs font-bold"
          >
            Close & Launch App
          </button>
        </div>
      </div>
    </div>
  );
};
