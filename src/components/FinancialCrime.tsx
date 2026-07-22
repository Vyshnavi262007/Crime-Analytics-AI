import React, { useState } from 'react';
import { 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Building2, 
  AlertOctagon, 
  ShieldAlert, 
  Lock, 
  CheckCircle2, 
  Search,
  ExternalLink,
  Cpu
} from 'lucide-react';
import { FinancialTransaction, Language } from '../types';
import { FINANCIAL_TRANSACTIONS } from '../data/kspData';

interface FinancialCrimeProps {
  language: Language;
}

export const FinancialCrime: React.FC<FinancialCrimeProps> = ({ language }) => {
  const [selectedTx, setSelectedTx] = useState<FinancialTransaction>(FINANCIAL_TRANSACTIONS[0]);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchVal, setSearchVal] = useState<string>('');

  const filteredTx = FINANCIAL_TRANSACTIONS.filter((tx) => {
    const matchesStatus = statusFilter === 'ALL' || tx.status === statusFilter;
    const matchesSearch = searchVal === '' ||
      tx.senderName.toLowerCase().includes(searchVal.toLowerCase()) ||
      tx.receiverName.toLowerCase().includes(searchVal.toLowerCase()) ||
      tx.bankName.toLowerCase().includes(searchVal.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a122c] border border-cyan-500/30 p-5 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <DollarSign className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl font-extrabold text-white">
              {language === 'kn' ? 'ಆರ್ಥಿಕ ಅಪರಾಧ ಮತ್ತು ಹವಾಲಾ ನಿಗ್ರಹ ವಿಭಾಗ' : 'Financial Crime & Anti-Hawala Intelligence'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            AI-driven money flow tracker, shell company detection, and rapid freezing of illicit bank accounts.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0e1c40] text-cyan-200 border border-cyan-500/30 text-xs px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="Frozen">Frozen Accounts</option>
            <option value="Under Investigation">Under Investigation</option>
            <option value="Flagged">AML Flagged</option>
          </select>

          <div className="relative">
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search Bank/Account..."
              className="bg-[#0e1c40] text-xs text-white placeholder-slate-400 pl-8 pr-3 py-2 rounded-xl border border-cyan-500/30 focus:outline-none"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#0a122c] border border-emerald-500/30 shadow-lg space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400">TOTAL FLAGGED VOLUME</span>
          <h3 className="text-2xl font-black text-emerald-400">₹ 3,77,00,000</h3>
          <p className="text-xs text-slate-300">Across 14 shell bank accounts in Karnataka</p>
        </div>

        <div className="p-4 rounded-xl bg-[#0a122c] border border-cyan-500/30 shadow-lg space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400">FROZEN ACCOUNTS</span>
          <h3 className="text-2xl font-black text-cyan-300">8 Accounts</h3>
          <p className="text-xs text-slate-300">Issued emergency police freeze directives</p>
        </div>

        <div className="p-4 rounded-xl bg-[#0a122c] border border-rose-500/30 shadow-lg space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400">HAWALA CHANNELS DETECTED</span>
          <h3 className="text-2xl font-black text-rose-400">4 Active Channels</h3>
          <p className="text-xs text-slate-300">Mysuru, Bengaluru, & Mangaluru corridors</p>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Money Flow Transactions Ledger Table */}
        <div className="lg:col-span-8 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-cyan-900/50">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span>Suspicious Transaction Ledger</span>
            </h3>
            <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/40">
              Live Bank API Sync
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0e1c40] text-slate-400 font-mono uppercase text-[10px]">
                <tr>
                  <th className="p-3">Transaction / Date</th>
                  <th className="p-3">Sender entity</th>
                  <th className="p-3">Receiver entity</th>
                  <th className="p-3">Amount (INR)</th>
                  <th className="p-3">Risk Score</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredTx.map((tx) => {
                  const isSelected = selectedTx.id === tx.id;
                  return (
                    <tr
                      key={tx.id}
                      onClick={() => setSelectedTx(tx)}
                      className={`cursor-pointer transition-all hover:bg-[#0e1f48] ${
                        isSelected ? 'bg-cyan-950/80 text-white font-semibold' : 'text-slate-300'
                      }`}
                    >
                      <td className="p-3 font-mono">
                        <span className="block font-bold text-cyan-300">{tx.txHash}</span>
                        <span className="text-[10px] text-slate-500">{tx.timestamp}</span>
                      </td>
                      <td className="p-3">
                        <span className="block font-bold text-slate-200">{tx.senderName}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{tx.senderAccount}</span>
                      </td>
                      <td className="p-3">
                        <span className="block font-bold text-slate-200">{tx.receiverName}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{tx.receiverAccount}</span>
                      </td>
                      <td className="p-3 font-mono font-black text-amber-300">
                        ₹ {tx.amountINR.toLocaleString()}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/30 font-mono font-bold text-[10px]">
                          {tx.riskScore}%
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          tx.status === 'Frozen'
                            ? 'bg-rose-600 text-white'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Transaction Money Flow Detail Inspector */}
        <div className="lg:col-span-4 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="pb-3 border-b border-cyan-900/50 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <AlertOctagon className="w-4 h-4 text-amber-400" />
              <span>Flow Graph Inspector</span>
            </h3>
            <span className="text-[10px] font-mono text-cyan-400">AML Engine v2.4</span>
          </div>

          {selectedTx && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#0e1c40] to-[#070e24] border border-cyan-500/30 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono">Tx ID: {selectedTx.id}</span>
                  <span className="text-amber-300 font-black font-mono text-sm">₹ {selectedTx.amountINR.toLocaleString()}</span>
                </div>

                {/* Sender -> Receiver Flow Diagram */}
                <div className="p-3 rounded-lg bg-[#070f26] border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-mono">DEBIT ACCOUNT</span>
                      <span className="font-bold text-white">{selectedTx.senderName}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-rose-400" />
                  </div>

                  <div className="w-full bg-cyan-500/20 h-1 my-1 rounded" />

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-mono">CREDIT ACCOUNT</span>
                      <span className="font-bold text-white">{selectedTx.receiverName}</span>
                    </div>
                    <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>

                <div className="text-xs space-y-1 font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Bank & Branch:</span>
                    <span className="text-cyan-200">{selectedTx.bankName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Execution Time:</span>
                    <span className="text-slate-300">{selectedTx.timestamp}</span>
                  </div>
                </div>
              </div>

              {/* Fraud Reason */}
              <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs space-y-1">
                <span className="text-rose-400 font-bold block">AI Fraud Detection Flag:</span>
                <p className="text-slate-300 leading-relaxed">{selectedTx.flagReason}</p>
              </div>

              {/* Quick Police Action */}
              <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-rose-950/80 border border-rose-400/40 transition-all flex items-center justify-center space-x-2">
                <Lock className="w-4 h-4" />
                <span>Issue Section 102 CrPC Bank Freeze Order</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
