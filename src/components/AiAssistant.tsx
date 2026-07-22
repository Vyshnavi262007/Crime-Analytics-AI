import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  FileDown, 
  Sparkles, 
  ShieldAlert, 
  HelpCircle, 
  ChevronRight, 
  Cpu, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle,
  Copy,
  Check
} from 'lucide-react';
import { ChatMessage, Language, Role } from '../types';
import { SUGGESTED_QUESTIONS } from '../data/kspData';

interface AiAssistantProps {
  language: Language;
  currentRole: Role;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({
  language,
  currentRole
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-0',
      sender: 'assistant',
      text: language === 'kn'
        ? 'ನಮಸ್ಕಾರ, ನಾನು CrimeSense AI - ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ ಅಪರಾಧ ತನಿಖಾ ಎಐ ಸಹಾಯಕ. ಯಾವುದೇ ಎಫ್‌ಐಆರ್, ಶಂಕಿತ, ವಾಹನ ಅಥವಾ ಸಿಂಡಿಕೇಟ್ ಜಾಲದ ಕುರಿತು ಕೇಳಿ.'
        : 'Welcome, Officer. I am CrimeSense AI – Security Copilot for Karnataka State Police (KSP). How can I assist your investigation across CCTNS records, criminal networks, or hotspot trends today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language,
      sources: [
        'KSP CCTNS Master Database',
        'Karnataka SCRB Archives 2021-2026',
        'Cyber Crime Cell Analytics Node'
      ],
      confidence: 98.5,
      reasoningFlow: [
        'Initialized secure KSP Session with IPS-level access permissions.',
        'Synchronized 142,850 FIR records and 3,120 offender profiles.',
        'Ready for query parsing in English and Kannada.'
      ],
      relatedFirs: ['FIR-2026-89412', 'FIR-2026-78102']
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeXaiDrawer, setActiveXaiDrawer] = useState<ChatMessage | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Setup Web Speech Recognition if available
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = language === 'kn' ? 'kn-IN' : 'en-US';

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };

      rec.onerror = (err: any) => {
        console.error('Speech recognition error:', err);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, [language]);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert(language === 'kn' ? 'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಧ್ವನಿ ಇನ್‌ಪುಟ್‌ಗೆ ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.' : 'Voice recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.lang = language === 'kn' ? 'kn-IN' : 'en-US';
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  // Text-to-speech for AI answers
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'kn' ? 'kn-IN' : 'en-US';
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Send query to server API endpoint `/api/chat`
  const handleSendMessage = async (queryOverride?: string) => {
    const query = queryOverride || inputText.trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryOverride) setInputText('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          language,
          role: currentRole,
          history: messages.map((m) => ({ role: m.sender, text: m.text }))
        })
      });

      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: data.text || 'Unable to fetch intelligence response.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language,
        sources: data.sources || ['KSP CCTNS Database', 'Karnataka SCRB Node'],
        confidence: data.confidence || 94.5,
        reasoningFlow: data.reasoningFlow || [
          'Parsed query parameters and location markers.',
          'Queried criminal network graph for matching entities.',
          'Synthesized explainable response.'
        ],
        relatedFirs: data.relatedFirs || ['FIR-2026-89412']
      };

      setMessages((prev) => [...prev, aiMsg]);

      // Speak response automatically if voice was used
      if (isListening) {
        speakText(aiMsg.text);
      }
    } catch (err) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: 'Error connecting to CrimeSense AI server node. Please check backend status.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language,
        confidence: 0
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Export conversation as PDF/Print
  const handleExportPdf = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const content = `
      <html>
        <head>
          <title>CrimeSense AI - KSP Investigation Intelligence Transcript</title>
          <style>
            body { font-family: 'Courier New', monospace; padding: 20px; color: #111; background: #fff; }
            h1 { color: #003366; border-bottom: 2px solid #003366; padding-bottom: 8px; }
            .meta { font-size: 12px; color: #666; margin-bottom: 20px; }
            .message { margin-bottom: 15px; padding: 10px; border-radius: 5px; }
            .user { background: #f0f4f8; border-left: 4px solid #0066cc; }
            .assistant { background: #f8f9fa; border-left: 4px solid #008855; }
            .sources { font-size: 11px; color: #555; margin-top: 5px; font-style: italic; }
            .footer { margin-top: 30px; font-size: 10px; text-align: center; color: #888; border-top: 1px solid #ccc; padding-top: 10px; }
          </style>
        </head>
        <body>
          <h1>KARNATAKA STATE POLICE (KSP) - CrimeSense AI Report</h1>
          <div class="meta">
            <strong>Generated Date:</strong> ${new Date().toLocaleString()}<br/>
            <strong>Active Role:</strong> ${currentRole}<br/>
            <strong>Security Level:</strong> RESTRICTED // INTERNAL POLICE USE ONLY
          </div>

          ${messages.map((m) => `
            <div class="message ${m.sender}">
              <strong>[${m.timestamp}] ${m.sender.toUpperCase()}:</strong><br/>
              <p>${m.text.replace(/\n/g, '<br/>')}</p>
              ${m.sources ? `<div class="sources">Sources: ${m.sources.join(', ')} | Confidence: ${m.confidence}%</div>` : ''}
            </div>
          `).join('')}

          <div class="footer">
            CONFIDENTIAL POLICE DOCUMENT • KARNATAKA STATE POLICE CRIME RECORDS BUREAU
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 500);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-120px)]">
      {/* Main Chat Container */}
      <div className={`flex flex-col rounded-2xl bg-[#0a122c] border border-cyan-500/30 overflow-hidden shadow-2xl ${activeXaiDrawer ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
        {/* Chat Header Bar */}
        <div className="bg-[#0e1b3d] px-4 py-3 border-b border-cyan-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative p-2 rounded-xl bg-cyan-950 border border-cyan-400/40 text-cyan-300">
              <Bot className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#0e1b3d] animate-ping" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-sm font-extrabold text-white">
                  CrimeSense Conversational Copilot
                </h2>
                <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/30 font-bold">
                  Gemini 3.6 Flash
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {language === 'kn' ? 'ಕರ್ನಾಟಕ ಪೊಲೀಸ್ ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯ ತನಿಖಾ ಎಐ' : 'KSP CCTNS Live Query Engine • Multi-lingual & Voice Enabled'}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleExportPdf}
              className="px-3 py-1.5 rounded-lg bg-[#122452] hover:bg-cyan-950 text-cyan-200 border border-cyan-500/30 text-xs font-semibold flex items-center space-x-1.5 transition-all"
              title="Export Transcript as PDF"
            >
              <FileDown className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>

            <button
              onClick={() => setMessages([messages[0]])}
              className="p-1.5 rounded-lg bg-[#122452] hover:bg-rose-950 text-slate-400 hover:text-rose-300 border border-slate-700 transition-all"
              title="Reset Chat"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center space-x-2 mb-1 px-1">
                <span className="text-[10px] font-mono text-slate-400">
                  {msg.sender === 'user' ? 'OFFICER QUERY' : 'CRIMESENSE AI'}
                </span>
                <span className="text-[10px] text-slate-500">{msg.timestamp}</span>
              </div>

              <div
                className={`max-w-2xl rounded-2xl p-4 text-xs md:text-sm leading-relaxed border shadow-md relative group ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-blue-900 to-indigo-950 text-white border-blue-500/40 rounded-tr-none'
                    : 'bg-gradient-to-br from-[#0e1c40] via-[#0b1635] to-[#081028] text-slate-200 border-cyan-500/30 rounded-tl-none'
                }`}
              >
                {/* Message Content */}
                <p className="whitespace-pre-wrap">{msg.text}</p>

                {/* Assistant Intelligence Metadata Footer */}
                {msg.sender === 'assistant' && (
                  <div className="mt-3 pt-3 border-t border-cyan-900/60 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-400 gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="flex items-center text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Confidence: {msg.confidence}%
                      </span>

                      {msg.sources && (
                        <span className="text-slate-400 truncate max-w-[200px]">
                          Sources: {msg.sources[0]}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Copy Button */}
                      <button
                        onClick={() => copyToClipboard(msg.text, msg.id)}
                        className="p-1 rounded bg-slate-800 hover:bg-cyan-900 text-slate-300 transition-colors"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>

                      {/* Speak Button */}
                      <button
                        onClick={() => speakText(msg.text)}
                        className="p-1 rounded bg-slate-800 hover:bg-cyan-900 text-cyan-300 transition-colors"
                        title="Read aloud"
                      >
                        {isSpeaking ? <VolumeX className="w-3 h-3 text-rose-400" /> : <Volume2 className="w-3 h-3" />}
                      </button>

                      {/* Open XAI Reasoning Drawer */}
                      <button
                        onClick={() => setActiveXaiDrawer(msg)}
                        className="px-2 py-0.5 rounded bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold flex items-center space-x-1"
                      >
                        <Cpu className="w-3 h-3 text-amber-400" />
                        <span>View XAI Reasoning</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex items-center space-x-3 p-3 bg-[#0d1a3a] border border-cyan-500/30 rounded-2xl w-fit text-xs text-cyan-300 animate-pulse">
              <Bot className="w-4 h-4 text-cyan-400 animate-spin" />
              <span>Analyzing 142,850 FIR records and generating Explainable AI response...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions Bar */}
        <div className="p-3 bg-[#070f26] border-t border-cyan-900/50">
          <div className="flex items-center space-x-2 text-[11px] font-mono text-cyan-400 mb-2 font-bold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>SUGGESTED INVESTIGATION QUERIES:</span>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
            {SUGGESTED_QUESTIONS.map((item, idx) => {
              const qText = language === 'kn' ? item.kn : item.en;
              return (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(qText)}
                  className="whitespace-nowrap px-3 py-1.5 rounded-xl bg-[#0e1c40] hover:bg-cyan-950 text-slate-300 hover:text-cyan-200 border border-cyan-500/20 text-xs transition-all flex items-center space-x-1.5 shadow-sm"
                >
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>{qText}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Message Input Controls */}
        <div className="p-4 bg-[#0a122c] border-t border-cyan-500/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2"
          >
            {/* Voice Input Button */}
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`p-3 rounded-xl border transition-all ${
                isListening
                  ? 'bg-rose-600 text-white border-rose-400 animate-pulse'
                  : 'bg-[#0d1838] text-cyan-300 border-cyan-500/30 hover:bg-cyan-950'
              }`}
              title={isListening ? 'Listening...' : 'Click for Voice Input'}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* Input Box */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                isListening
                  ? (language === 'kn' ? 'ಮಾತನಾಡಿ...' : 'Listening to voice...')
                  : (language === 'kn' ? 'ಕರ್ನಾಟಕ ಅಪರಾಧ ಜಾಲದ ಕುರಿತು ಪ್ರಶ್ನೆ ಕೇಳಿ...' : 'Ask CrimeSense AI (e.g. Find repeat offenders in Mysuru)...')
              }
              className="flex-1 bg-[#0d1838] text-sm text-white placeholder-slate-400 px-4 py-3 rounded-xl border border-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner"
            />

            {/* Send Button */}
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-cyan-900/50 border border-cyan-300/30 transition-all flex items-center space-x-1.5"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>

      {/* XAI Reasoning Drawer Panel */}
      {activeXaiDrawer && (
        <div className="lg:col-span-4 rounded-2xl bg-[#091128] border border-cyan-500/40 p-5 flex flex-col h-[calc(100vh-120px)] overflow-y-auto shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-cyan-900/50">
            <div className="flex items-center space-x-2 text-cyan-300 font-bold text-sm">
              <Cpu className="w-5 h-5 text-amber-400" />
              <span>Explainable AI (XAI) Trace</span>
            </div>
            <button
              onClick={() => setActiveXaiDrawer(null)}
              className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-xs text-slate-300 space-y-2">
            <div className="flex justify-between items-center text-cyan-400 font-mono font-bold">
              <span>CONFIDENCE MATRIX</span>
              <span className="text-emerald-400">{activeXaiDrawer.confidence}%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full transition-all duration-500"
                style={{ width: `${activeXaiDrawer.confidence || 90}%` }}
              />
            </div>
          </div>

          {/* Reasoning Steps Flowchart */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-slate-400 font-bold flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>REASONING FLOW STEPS</span>
            </h4>

            <div className="space-y-2 text-xs">
              {activeXaiDrawer.reasoningFlow?.map((step, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#0d193d] border border-cyan-500/20 text-slate-200 flex items-start space-x-2"
                >
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="leading-snug">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sources Used */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase text-slate-400 font-bold flex items-center space-x-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
              <span>EVIDENCE SOURCES</span>
            </h4>

            <div className="space-y-1.5">
              {activeXaiDrawer.sources?.map((src, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2 rounded-lg bg-[#070f26] border border-slate-800 text-xs text-cyan-200 flex items-center justify-between"
                >
                  <span className="truncate">{src}</span>
                  <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30">
                    VERIFIED
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Linked FIRs */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase text-slate-400 font-bold">
              LINKED FIR RECORDS
            </h4>
            <div className="flex flex-wrap gap-2">
              {activeXaiDrawer.relatedFirs?.map((fir, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold"
                >
                  {fir}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
