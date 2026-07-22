import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  FileText, 
  Database, 
  Activity, 
  Lock, 
  UserPlus, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCw,
  Search
} from 'lucide-react';
import { UserAccount, AuditLogItem, Language, Role } from '../types';
import { DEMO_USERS, AUDIT_LOGS } from '../data/kspData';

interface AdminDashboardProps {
  language: Language;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ language }) => {
  const [usersList, setUsersList] = useState<UserAccount[]>(DEMO_USERS);
  const [logsList] = useState<AuditLogItem[]>(AUDIT_LOGS);
  const [activeTab, setActiveTab] = useState<'users' | 'audit' | 'datasets' | 'aimonitor'>('users');
  const [showAddUserModal, setShowAddUserModal] = useState<boolean>(false);

  const [newUserName, setNewUserName] = useState('');
  const [newUserBadge, setNewUserBadge] = useState('');
  const [newUserRole, setNewUserRole] = useState<Role>('Investigator');
  const [newUserDistrict, setNewUserDistrict] = useState('Bengaluru Urban');

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserBadge.trim()) return;

    const user: UserAccount = {
      id: `usr-${Date.now()}`,
      name: newUserName,
      badgeNumber: newUserBadge,
      role: newUserRole,
      district: newUserDistrict,
      email: `${newUserName.toLowerCase().replace(/\s+/g, '.')}@ksp.gov.in`,
      status: 'ACTIVE',
      lastLogin: 'Just now'
    };

    setUsersList([user, ...usersList]);
    setNewUserName('');
    setNewUserBadge('');
    setShowAddUserModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a122c] border border-cyan-500/30 p-5 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold text-white">
              {language === 'kn' ? 'ಆಡಳಿತ ಮತ್ತು ಪರಿಶೋಧನಾ ನಿಯಂತ್ರಣ ಕೇಂದ್ರ' : 'KSP Platform Administration & Audit Logs'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Role-based access control (RBAC), live CCTNS dataset ingestion, and Gemini AI performance telemetry.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 bg-[#0e1c40] p-1 rounded-xl border border-cyan-500/30 text-xs font-bold">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'users' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-300 hover:text-white'
            }`}
          >
            User Management
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'audit' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-300 hover:text-white'
            }`}
          >
            Audit Logs
          </button>
          <button
            onClick={() => setActiveTab('datasets')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'datasets' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-300 hover:text-white'
            }`}
          >
            Datasets
          </button>
          <button
            onClick={() => setActiveTab('aimonitor')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'aimonitor' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-300 hover:text-white'
            }`}
          >
            AI Monitoring
          </button>
        </div>
      </div>

      {/* Tab Content: Users Management */}
      {activeTab === 'users' && (
        <div className="rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-cyan-900/50">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>KSP Officer Account Directory ({usersList.length} Active Accounts)</span>
            </h3>

            <button
              onClick={() => setShowAddUserModal(true)}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-white text-xs font-bold flex items-center space-x-1.5 shadow"
            >
              <UserPlus className="w-4 h-4" />
              <span>Provision Officer Access</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0e1c40] text-slate-400 font-mono uppercase text-[10px]">
                <tr>
                  <th className="p-3">Officer Name / Email</th>
                  <th className="p-3">Badge Number</th>
                  <th className="p-3">Assigned Persona Role</th>
                  <th className="p-3">District Range</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {usersList.map((usr) => (
                  <tr key={usr.id} className="text-slate-200 hover:bg-[#0e1f48] transition-all">
                    <td className="p-3">
                      <span className="font-bold text-white block">{usr.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{usr.email}</span>
                    </td>
                    <td className="p-3 font-mono font-bold text-cyan-300">{usr.badgeNumber}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-mono text-[10px] font-bold">
                        {usr.role}
                      </span>
                    </td>
                    <td className="p-3 text-slate-300">{usr.district}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                        {usr.status}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400 font-mono">{usr.lastLogin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab Content: Audit Logs */}
      {activeTab === 'audit' && (
        <div className="rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-cyan-900/50">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Real-time Security & Query Audit Stream</span>
            </h3>
            <span className="text-[10px] font-mono text-emerald-400">Section 43A IT Act Compliance</span>
          </div>

          <div className="space-y-2">
            {logsList.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-[#070f26] border border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-400">{log.timestamp}</span>
                    <span className="font-bold text-cyan-300">{log.user} ({log.role})</span>
                    <span className="text-[10px] text-slate-500">[{log.ipAddress}]</span>
                  </div>
                  <p className="text-slate-200">{log.action}</p>
                </div>

                <span className={`px-2 py-0.5 rounded text-[10px] font-bold w-fit ${
                  log.status === 'SUCCESS'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                    : 'bg-rose-950 text-rose-300 border border-rose-500/40'
                }`}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content: Datasets */}
      {activeTab === 'datasets' && (
        <div className="rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="pb-3 border-b border-cyan-900/50">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <span>CCTNS Data Ingestion & Index Pipeline</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-[#0e1c40] border border-cyan-500/30 space-y-1">
              <span className="text-slate-400 text-[10px]">CCTNS MASTER FIR INDEX</span>
              <p className="text-xl font-bold text-white">142,850 Records</p>
              <p className="text-emerald-400 text-[10px]">Synced 2 mins ago</p>
            </div>

            <div className="p-4 rounded-xl bg-[#0e1c40] border border-cyan-500/30 space-y-1">
              <span className="text-slate-400 text-[10px]">CRIMINAL GRAPH NODES</span>
              <p className="text-xl font-bold text-cyan-300">38,420 Nodes</p>
              <p className="text-emerald-400 text-[10px]">Index latency 12ms</p>
            </div>

            <div className="p-4 rounded-xl bg-[#0e1c40] border border-cyan-500/30 space-y-1">
              <span className="text-slate-400 text-[10px]">FASTAG & CDR PIPELINE</span>
              <p className="text-xl font-bold text-amber-300">1.2M Daily Events</p>
              <p className="text-emerald-400 text-[10px]">Real-time Kafka Stream</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: AI Monitoring */}
      {activeTab === 'aimonitor' && (
        <div className="rounded-2xl bg-[#0a122c] border border-cyan-500/30 p-5 shadow-2xl space-y-4">
          <div className="pb-3 border-b border-cyan-900/50">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <span>Gemini 3.6 Model Health & Latency Telemetry</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-[#0e1c40] border border-cyan-500/30 space-y-1">
              <span className="text-slate-400 text-[10px]">MODEL ENGINE</span>
              <p className="text-sm font-bold text-white">Gemini 3.6 Flash</p>
              <p className="text-emerald-400 text-[10px]">Server-Side Express</p>
            </div>

            <div className="p-4 rounded-xl bg-[#0e1c40] border border-cyan-500/30 space-y-1">
              <span className="text-slate-400 text-[10px]">AVG LATENCY</span>
              <p className="text-sm font-bold text-cyan-300">380 ms / Query</p>
              <p className="text-emerald-400 text-[10px]">Sub-second response</p>
            </div>

            <div className="p-4 rounded-xl bg-[#0e1c40] border border-cyan-500/30 space-y-1">
              <span className="text-slate-400 text-[10px]">XAI ACCURACY</span>
              <p className="text-sm font-bold text-emerald-400">98.4% Confidence</p>
              <p className="text-slate-400 text-[10px]">Evidence Verified</p>
            </div>

            <div className="p-4 rounded-xl bg-[#0e1c40] border border-cyan-500/30 space-y-1">
              <span className="text-slate-400 text-[10px]">LANGUAGE ENCODING</span>
              <p className="text-sm font-bold text-amber-300">EN + KN Script</p>
              <p className="text-slate-400 text-[10px]">Kannada Speech AI</p>
            </div>
          </div>
        </div>
      )}

      {/* Add Officer Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0a122c] border border-cyan-500/40 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-cyan-900/50">
              <h3 className="text-base font-bold text-white">Provision KSP Officer Account</h3>
              <button onClick={() => setShowAddUserModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 block mb-1 font-mono">Officer Name:</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. Insp. S. Hegde"
                  className="w-full bg-[#0d1838] text-white p-2.5 rounded-xl border border-cyan-500/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-mono">Badge ID Number:</label>
                <input
                  type="text"
                  required
                  value={newUserBadge}
                  onChange={(e) => setNewUserBadge(e.target.value)}
                  placeholder="e.g. KSP-IND-9021"
                  className="w-full bg-[#0d1838] text-white p-2.5 rounded-xl border border-cyan-500/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-mono">Access Persona Role:</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as Role)}
                  className="w-full bg-[#0d1838] text-cyan-200 p-2.5 rounded-xl border border-cyan-500/30 focus:outline-none"
                >
                  <option value="Investigator">Investigator</option>
                  <option value="Crime Analyst">Crime Analyst</option>
                  <option value="Supervisor">Supervisor</option>
                  <option value="Policymaker">Policymaker</option>
                  <option value="System Administrator">System Administrator</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-mono">District Jurisdiction:</label>
                <input
                  type="text"
                  value={newUserDistrict}
                  onChange={(e) => setNewUserDistrict(e.target.value)}
                  className="w-full bg-[#0d1838] text-white p-2.5 rounded-xl border border-cyan-500/30 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold shadow transition-all"
              >
                Create Officer Credentials
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
