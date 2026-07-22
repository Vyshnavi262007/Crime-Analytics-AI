import React, { useState } from 'react';
import { 
  Network, 
  Users, 
  FileText, 
  Car, 
  Phone, 
  Building2, 
  MapPin, 
  ShieldAlert, 
  Info, 
  Filter, 
  Search,
  ExternalLink,
  Zap,
  Lock
} from 'lucide-react';
import { NetworkNode, NetworkLink, GangSyndicate, Language } from '../types';
import { NETWORK_NODES, NETWORK_LINKS, GANG_SYNDICATES } from '../data/kspData';

interface CriminalNetworkProps {
  language: Language;
}

export const CriminalNetwork: React.FC<CriminalNetworkProps> = ({ language }) => {
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(NETWORK_NODES[0]);
  const [selectedGangFilter, setSelectedGangFilter] = useState<string>('ALL');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter nodes based on user criteria
  const filteredNodes = NETWORK_NODES.filter((node) => {
    const matchesGang = selectedGangFilter === 'ALL' || node.gangId === selectedGangFilter;
    const matchesType = selectedTypeFilter === 'ALL' || node.type === selectedTypeFilter;
    const matchesSearch = searchQuery === '' || 
      node.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      JSON.stringify(node.details).toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGang && matchesType && matchesSearch;
  });

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'criminal': return <Users className="w-4 h-4 text-amber-400" />;
      case 'fir': return <FileText className="w-4 h-4 text-cyan-400" />;
      case 'vehicle': return <Car className="w-4 h-4 text-emerald-400" />;
      case 'phone': return <Phone className="w-4 h-4 text-purple-400" />;
      case 'bank': return <Building2 className="w-4 h-4 text-rose-400" />;
      case 'location': return <MapPin className="w-4 h-4 text-blue-400" />;
      default: return <Network className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a122c] border border-cyan-500/30 p-5 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <Network className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-extrabold text-white">
              {language === 'kn' ? 'ಸಂಘಟಿತ ಅಪರಾಧಿ ಸಿಂಡಿಕೇಟ್ ಜಾಲ' : 'Karnataka Criminal Network Graph'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Entity-relationship mapping connecting criminals, victims, FIRs, vehicles, burner phones, bank accounts, and safehouses.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Gang Filter */}
          <select
            value={selectedGangFilter}
            onChange={(e) => setSelectedGangFilter(e.target.value)}
            className="bg-[#0e1c40] text-cyan-200 border border-cyan-500/30 text-xs px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="ALL">All Gang Syndicates</option>
            {GANG_SYNDICATES.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>

          {/* Type Filter */}
          <select
            value={selectedTypeFilter}
            onChange={(e) => setSelectedTypeFilter(e.target.value)}
            className="bg-[#0e1c40] text-cyan-200 border border-cyan-500/30 text-xs px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="ALL">All Entity Types</option>
            <option value="criminal">Criminals</option>
            <option value="fir">FIRs</option>
            <option value="phone">Phones / CDR</option>
            <option value="bank">Bank Accounts</option>
            <option value="vehicle">Vehicles</option>
            <option value="location">Safehouses</option>
          </select>

          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter node..."
              className="bg-[#0e1c40] text-xs text-white placeholder-slate-400 pl-8 pr-3 py-2 rounded-xl border border-cyan-500/30 focus:outline-none"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>
        </div>
      </div>

      {/* Gang Legend Badges */}
      <div className="flex flex-wrap items-center gap-3 bg-[#0a122c] border border-cyan-900/40 p-3 rounded-xl text-xs font-medium">
        <span className="text-slate-400 font-mono uppercase text-[11px] font-bold">Syndicates Color Key:</span>
        {GANG_SYNDICATES.map((g) => (
          <div
            key={g.id}
            onClick={() => setSelectedGangFilter(selectedGangFilter === g.id ? 'ALL' : g.id)}
            className={`cursor-pointer px-3 py-1 rounded-lg border transition-all flex items-center space-x-2 ${
              selectedGangFilter === g.id
                ? 'bg-cyan-950 border-cyan-400 ring-1 ring-cyan-400 shadow'
                : 'bg-[#0d1838] border-slate-800 hover:border-cyan-500/40'
            }`}
          >
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: g.color }} />
            <span className="text-slate-200 font-semibold">{g.name}</span>
            <span className="text-[10px] text-slate-400 font-mono">({g.activeMembers} members)</span>
          </div>
        ))}
      </div>

      {/* Main Graph Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual Graph Canvas Simulation */}
        <div className="lg:col-span-8 rounded-2xl bg-[#081024] border border-cyan-500/30 p-6 shadow-2xl relative min-h-[500px] flex flex-col justify-between overflow-hidden">
          {/* Circuit background overlay */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

          {/* Top Status Overlay */}
          <div className="relative z-10 flex items-center justify-between pb-3 border-b border-cyan-900/40">
            <span className="text-xs font-mono text-cyan-300 font-bold flex items-center">
              <Zap className="w-3.5 h-3.5 text-amber-400 mr-1.5 animate-pulse" />
              INTERACTIVE ENTITY RELATIONSHIP MATRIX
            </span>
            <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              {filteredNodes.length} Active Nodes Rendered
            </span>
          </div>

          {/* Interactive Visual Node Clusters */}
          <div className="relative z-10 my-auto py-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filteredNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`cursor-pointer group relative p-3.5 rounded-2xl transition-all duration-200 flex flex-col items-center text-center space-y-2 border ${
                    isSelected
                      ? 'bg-gradient-to-b from-cyan-950 to-blue-950 border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.4)] scale-105 z-20'
                      : 'bg-[#0b1636] border-cyan-500/20 hover:border-cyan-400 hover:bg-[#0e1e48] shadow'
                  }`}
                >
                  {/* Node Icon Avatar */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center border shadow-inner relative"
                    style={{
                      borderColor: node.color || '#38bdf8',
                      backgroundColor: node.color ? `${node.color}20` : '#0284c720'
                    }}
                  >
                    {getNodeIcon(node.type)}
                    {node.riskScore && node.riskScore > 90 && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full animate-ping border-2 border-[#0b1636]" />
                    )}
                  </div>

                  {/* Node Label */}
                  <div className="space-y-0.5 max-w-full">
                    <p className="text-xs font-extrabold text-white group-hover:text-cyan-300 truncate">
                      {node.label}
                    </p>
                    <span className="text-[10px] font-mono text-cyan-400/80 uppercase tracking-wider block">
                      {node.type}
                    </span>
                  </div>

                  {/* Risk Badge */}
                  {node.riskScore && (
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Risk {node.riskScore}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Graph Footer Note */}
          <div className="relative z-10 pt-3 border-t border-cyan-900/40 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>Click any node to inspect detailed police intelligence ledger</span>
            <span>KSP CCTNS Graph Index v4.2</span>
          </div>
        </div>

        {/* Selected Node Inspector Panel */}
        <div className="lg:col-span-4 rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="pb-3 border-b border-cyan-900/50 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <Info className="w-4 h-4 text-cyan-400" />
              <span>Entity Intelligence Dossier</span>
            </h3>
            <span className="text-[10px] text-amber-300 font-mono bg-amber-950 px-2 py-0.5 rounded border border-amber-500/40">
              CONFIDENTIAL
            </span>
          </div>

          {selectedNode ? (
            <div className="space-y-4">
              {/* Primary Node Badge */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#0e1c40] to-[#070e24] border border-cyan-500/30 space-y-2">
                <div className="flex items-center space-x-3">
                  <div
                    className="p-3 rounded-xl border"
                    style={{
                      borderColor: selectedNode.color || '#06b6d4',
                      backgroundColor: `${selectedNode.color || '#06b6d4'}20`
                    }}
                  >
                    {getNodeIcon(selectedNode.type)}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">{selectedNode.label}</h4>
                    <p className="text-xs text-cyan-300 font-mono uppercase">{selectedNode.type} RECORD</p>
                  </div>
                </div>

                {selectedNode.gangName && (
                  <div className="pt-2 border-t border-slate-800 text-xs flex justify-between">
                    <span className="text-slate-400">Affiliated Syndicate:</span>
                    <span className="font-bold text-amber-300">{selectedNode.gangName}</span>
                  </div>
                )}
              </div>

              {/* Details Key-Value List */}
              <div className="space-y-2">
                <h5 className="text-xs font-mono uppercase text-slate-400 font-bold">
                  POLICE LEDGER ATTRIBUTES
                </h5>
                <div className="space-y-1.5 font-mono text-xs">
                  {Object.entries(selectedNode.details).map(([key, val]) => (
                    <div key={key} className="p-2.5 rounded-lg bg-[#070f26] border border-slate-800 flex justify-between">
                      <span className="text-slate-400">{key}:</span>
                      <span className="font-bold text-cyan-200 text-right max-w-[200px] truncate">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connected Links */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <h5 className="text-xs font-mono uppercase text-slate-400 font-bold">
                  DIRECT GRAPH LINKAGES
                </h5>
                <div className="space-y-1.5 text-xs">
                  {NETWORK_LINKS.filter(
                    (l) => l.source === selectedNode.id || l.target === selectedNode.id
                  ).map((link, idx) => {
                    const otherId = link.source === selectedNode.id ? link.target : link.source;
                    const otherNode = NETWORK_NODES.find((n) => n.id === otherId);
                    return (
                      <div
                        key={idx}
                        onClick={() => otherNode && setSelectedNode(otherNode)}
                        className="cursor-pointer p-2.5 rounded-lg bg-[#0e1c40] hover:bg-cyan-950 border border-cyan-500/20 text-slate-200 flex items-center justify-between transition-all"
                      >
                        <div>
                          <span className="font-bold text-cyan-300 block">{otherNode?.label || otherId}</span>
                          <span className="text-[10px] text-slate-400">{link.relation}</span>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
                          {link.confidence}% match
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs">
              Select any node in the graph to view intelligence details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
