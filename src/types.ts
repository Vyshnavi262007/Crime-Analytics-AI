export type Role = 
  | 'Investigator' 
  | 'Crime Analyst' 
  | 'Supervisor' 
  | 'Policymaker' 
  | 'System Administrator';

export type Language = 'en' | 'kn';

export type NavigationTab = 
  | 'home' 
  | 'assistant' 
  | 'analytics' 
  | 'network' 
  | 'hotspots' 
  | 'financial' 
  | 'forecasting' 
  | 'profiling' 
  | 'xai' 
  | 'admin';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language: Language;
  sources?: string[];
  confidence?: number;
  reasoningFlow?: string[];
  relatedFirs?: string[];
  isVoiceInput?: boolean;
}

export interface StatisticCard {
  title: string;
  titleKn: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  description: string;
  badgeText: string;
  category: 'total' | 'active' | 'hotspot' | 'offender' | 'alert';
}

export interface DistrictCrimeInfo {
  id: string;
  name: string;
  nameKn: string;
  totalCrimes: number;
  activeCases: number;
  hotspotZones: number;
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  topCrimeCategory: string;
  policeStations: number;
  coords: { x: number; y: number }; // Relative map coordinates for Karnataka interactive SVG
  convictionRate: number;
}

export interface NetworkNode {
  id: string;
  label: string;
  type: 'criminal' | 'victim' | 'fir' | 'vehicle' | 'phone' | 'bank' | 'location' | 'associate';
  gangId?: string;
  gangName?: string;
  color?: string;
  riskScore?: number;
  details: Record<string, string>;
}

export interface NetworkLink {
  source: string;
  target: string;
  relation: string;
  confidence: number;
}

export interface GangSyndicate {
  id: string;
  name: string;
  color: string;
  leader: string;
  activeMembers: number;
  primaryArea: string;
  knownCrimes: string[];
}

export interface FinancialTransaction {
  id: string;
  txHash: string;
  senderName: string;
  senderAccount: string;
  receiverName: string;
  receiverAccount: string;
  amountINR: number;
  bankName: string;
  timestamp: string;
  riskScore: number;
  flagReason: string;
  status: 'Flagged' | 'Under Investigation' | 'Frozen' | 'Cleared';
}

export interface CrimeForecastData {
  district: string;
  currentCrimeIndex: number;
  forecastedCrimeIndex: number;
  weeklySurgeProb: number;
  predictedHotspots: string[];
  seasonalTrend: string;
  recommendedPatrols: number;
  gangAlert: string;
}

export interface OffenderProfileData {
  id: string;
  name: string;
  alias: string;
  age: number;
  gender: string;
  photoUrl: string;
  riskScore: number;
  recidivismProbability: number;
  modusOperandi: string;
  threatLevel: 'EXTREME' | 'HIGH' | 'MODERATE' | 'MONITORED';
  totalFirs: number;
  sociologicalInsights: {
    education: string;
    employmentStatus: string;
    economicStressIndex: number; // 1 - 100
    urbanRuralOrigin: string;
    migrationHistory: string;
    socialRiskFactors: string[];
  };
  crimeTimeline: {
    year: number;
    firNo: string;
    offense: string;
    location: string;
    status: string;
  }[];
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  user: string;
  role: Role;
  action: string;
  district: string;
  ipAddress: string;
  status: 'SUCCESS' | 'DENIED' | 'FLAGGED';
}

export interface UserAccount {
  id: string;
  name: string;
  badgeNumber: string;
  role: Role;
  district: string;
  email: string;
  status: 'ACTIVE' | 'SUSPENDED';
  lastLogin: string;
}
