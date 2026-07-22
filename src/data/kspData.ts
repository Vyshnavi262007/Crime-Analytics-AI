import {
  StatisticCard,
  DistrictCrimeInfo,
  NetworkNode,
  NetworkLink,
  GangSyndicate,
  FinancialTransaction,
  CrimeForecastData,
  OffenderProfileData,
  AuditLogItem,
  UserAccount
} from '../types';

export const KSP_STATISTICS: StatisticCard[] = [
  {
    title: 'Total FIRs Registered',
    titleKn: 'ಒಟ್ಟು ದಾಖಲಾದ ಎಫ್‌ಐಆರ್‌ಗಳು',
    value: '142,850',
    change: '+3.2% vs 2025',
    isPositive: false,
    description: 'Digitized CCTNS database entries across 31 districts',
    badgeText: 'CCTNS Sync Live',
    category: 'total'
  },
  {
    title: 'Active Investigations',
    titleKn: 'ಸಕ್ರಿಯ ತನಿಖೆಗಳು',
    value: '12,430',
    change: '-5.8% bottleneck',
    isPositive: true,
    description: 'Current active cases under IO investigation',
    badgeText: '84.2% AI Clearance',
    category: 'active'
  },
  {
    title: 'Crime Hotspots Identified',
    titleKn: 'ಗುರುತಿಸಲಾದ ಅಪರಾಧ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು',
    value: '84 Zones',
    change: '12 High-Priority',
    isPositive: false,
    description: 'AI spatial clustering in Bengaluru, Hubballi & Mysuru',
    badgeText: 'Spatial Clustering',
    category: 'hotspot'
  },
  {
    title: 'Tracked Repeat Offenders',
    titleKn: 'ಗುರುತಿಸಿದ ಪುನರಾವರ್ತಿತ ಅಪರಾಧಿಗಳು',
    value: '3,120',
    change: '88% Geofenced',
    isPositive: true,
    description: 'AI recidivism matrix with live location alerts',
    badgeText: 'Bio-Matrix Active',
    category: 'offender'
  },
  {
    title: 'AI Critical High-Risk Alerts',
    titleKn: 'ಎಐ ಉನ್ನತ ಅಪಾಯದ ಎಚ್ಚರಿಕೆಗಳು',
    value: '142 Alerts',
    change: 'Requires Action',
    isPositive: false,
    description: 'Predictive gang collision & cyber surge alerts',
    badgeText: 'Real-time XAI',
    category: 'alert'
  }
];

export const KARNATAKA_DISTRICTS: DistrictCrimeInfo[] = [
  {
    id: 'dist-01',
    name: 'Bengaluru Urban',
    nameKn: 'ಬೆಂಗಳೂರು ನಗರ',
    totalCrimes: 42150,
    activeCases: 3840,
    hotspotZones: 24,
    riskLevel: 'CRITICAL',
    topCrimeCategory: 'Cyber Crime & Burglary',
    policeStations: 108,
    coords: { x: 48, y: 72 },
    convictionRate: 68.4
  },
  {
    id: 'dist-02',
    name: 'Bengaluru Rural',
    nameKn: 'ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ',
    totalCrimes: 9820,
    activeCases: 890,
    hotspotZones: 6,
    riskLevel: 'MEDIUM',
    topCrimeCategory: 'Land Fraud & Theft',
    policeStations: 22,
    coords: { x: 52, y: 70 },
    convictionRate: 61.2
  },
  {
    id: 'dist-03',
    name: 'Mysuru',
    nameKn: 'ಮೈಸೂರು',
    totalCrimes: 14200,
    activeCases: 1120,
    hotspotZones: 8,
    riskLevel: 'HIGH',
    topCrimeCategory: 'Financial Scams & Break-ins',
    policeStations: 38,
    coords: { x: 38, y: 82 },
    convictionRate: 74.1
  },
  {
    id: 'dist-04',
    name: 'Hubballi-Dharwad',
    nameKn: 'ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ',
    totalCrimes: 18400,
    activeCases: 1650,
    hotspotZones: 12,
    riskLevel: 'HIGH',
    topCrimeCategory: 'Gang Collisions & Vehicle Theft',
    policeStations: 32,
    coords: { x: 30, y: 38 },
    convictionRate: 65.8
  },
  {
    id: 'dist-05',
    name: 'Mangaluru (Dakshina Kannada)',
    nameKn: 'ಮಂಗಳೂರು (ದಕ್ಷಿಣ ಕನ್ನಡ)',
    totalCrimes: 13100,
    activeCases: 1040,
    hotspotZones: 9,
    riskLevel: 'HIGH',
    topCrimeCategory: 'Smuggling & Communal Offenses',
    policeStations: 34,
    coords: { x: 20, y: 78 },
    convictionRate: 71.0
  },
  {
    id: 'dist-06',
    name: 'Belagavi',
    nameKn: 'ಬೆಳಗಾವಿ',
    totalCrimes: 16800,
    activeCases: 1390,
    hotspotZones: 10,
    riskLevel: 'HIGH',
    topCrimeCategory: 'Border Smuggling & extortion',
    policeStations: 44,
    coords: { x: 22, y: 22 },
    convictionRate: 63.5
  },
  {
    id: 'dist-07',
    name: 'Kalaburagi',
    nameKn: 'ಕಲಬುರಗಿ',
    totalCrimes: 12400,
    activeCases: 980,
    hotspotZones: 7,
    riskLevel: 'MEDIUM',
    topCrimeCategory: 'Agrarian Property Disputes',
    policeStations: 30,
    coords: { x: 55, y: 25 },
    convictionRate: 59.8
  },
  {
    id: 'dist-08',
    name: 'Shivamogga',
    nameKn: 'ಶಿವಮೊಗ್ಗ',
    totalCrimes: 8900,
    activeCases: 640,
    hotspotZones: 4,
    riskLevel: 'MEDIUM',
    topCrimeCategory: 'Illegal Mining & Assault',
    policeStations: 26,
    coords: { x: 32, y: 55 },
    convictionRate: 67.2
  },
  {
    id: 'dist-09',
    name: 'Ballari',
    nameKn: 'ಬಳ್ಳಾರಿ',
    totalCrimes: 10100,
    activeCases: 810,
    hotspotZones: 5,
    riskLevel: 'MEDIUM',
    topCrimeCategory: 'Commercial Extortion',
    policeStations: 28,
    coords: { x: 50, y: 42 },
    convictionRate: 64.0
  },
  {
    id: 'dist-10',
    name: 'Udupi',
    nameKn: 'ಉಡುಪಿ',
    totalCrimes: 6400,
    activeCases: 420,
    hotspotZones: 2,
    riskLevel: 'LOW',
    topCrimeCategory: 'Maritime Cyber Phishing',
    policeStations: 20,
    coords: { x: 18, y: 68 },
    convictionRate: 78.5
  }
];

export const GANG_SYNDICATES: GangSyndicate[] = [
  {
    id: 'gang-01',
    name: 'K-Network Cyber Matrix',
    color: '#06b6d4', // Cyan
    leader: 'Shahid "Cipher" Ahmed',
    activeMembers: 18,
    primaryArea: 'Bengaluru Tech Corridor & Electronic City',
    knownCrimes: ['UPI Phishing', 'ATM Wiretapping', 'Crypto Laundering']
  },
  {
    id: 'gang-02',
    name: 'Shadow Ring Burglar Syndicate',
    color: '#f59e0b', // Amber
    leader: 'Nagaraj "Snake" Gowda',
    activeMembers: 12,
    primaryArea: 'Outer Ring Road, Bengaluru & Mysuru Highway',
    knownCrimes: ['Night Commercial Break-ins', 'Gold Vault Heists', 'Vehicle Chop-shops']
  },
  {
    id: 'gang-03',
    name: 'Coastal Smuggling Cartel',
    color: '#ec4899', // Pink
    leader: 'Ramesh "Rudra" Patil',
    activeMembers: 24,
    primaryArea: 'Mangaluru Port & Karwar Coast',
    knownCrimes: ['Maritime Contraband', 'Shell Company Money Transfers', 'Hawala Channels']
  },
  {
    id: 'gang-04',
    name: 'Deccan Extortion Front',
    color: '#8b5cf6', // Purple
    leader: 'Vikram "Don" Bhonsle',
    activeMembers: 15,
    primaryArea: 'Belagavi Border & Hubballi Industrial Belt',
    knownCrimes: ['Real Estate Extortion', 'Illegal Firearms', 'Contract Assault']
  }
];

export const NETWORK_NODES: NetworkNode[] = [
  {
    id: 'node-c1',
    label: 'Nagaraj "Snake" Gowda',
    type: 'criminal',
    gangId: 'gang-02',
    gangName: 'Shadow Ring Burglar Syndicate',
    color: '#f59e0b',
    riskScore: 92,
    details: {
      Role: 'Syndicate Kingpin',
      Aadhaar: 'XXXX-XXXX-9021',
      KnownLocation: 'Koramangala 4th Block, Bengaluru',
      Status: 'Absconding / High Alert',
      FIRsLinked: '14 Cases'
    }
  },
  {
    id: 'node-c2',
    label: 'Shahid "Cipher" Ahmed',
    type: 'criminal',
    gangId: 'gang-01',
    gangName: 'K-Network Cyber Matrix',
    color: '#06b6d4',
    riskScore: 88,
    details: {
      Role: 'Cyber Architect',
      Specialty: 'Bank Malware & Darknet Laundering',
      Location: 'HSR Layout Sector 1',
      FIRsLinked: '9 Cases'
    }
  },
  {
    id: 'node-c3',
    label: 'Ramesh "Rudra" Patil',
    type: 'criminal',
    gangId: 'gang-03',
    gangName: 'Coastal Smuggling Cartel',
    color: '#ec4899',
    riskScore: 95,
    details: {
      Role: 'Cartel Logistics Chief',
      Location: 'Ullal, Mangaluru',
      FIRsLinked: '21 Cases'
    }
  },
  {
    id: 'node-fir1',
    label: 'FIR #KSP-2026-89412',
    type: 'fir',
    riskScore: 78,
    details: {
      Offense: 'IPC 380/457 Night Burglary',
      PoliceStation: 'Whitefield PS, Bengaluru',
      Date: '2026-06-14',
      LossValue: '₹ 42,50,000 Gold & Cash'
    }
  },
  {
    id: 'node-fir2',
    label: 'FIR #KSP-2026-78102',
    type: 'fir',
    riskScore: 84,
    details: {
      Offense: 'IT Act Sec 66D Online Fraud',
      PoliceStation: 'Cyber Crime PS Mysuru',
      Date: '2026-07-02',
      LossValue: '₹ 1,12,000,000 Fake Investment Scam'
    }
  },
  {
    id: 'node-p1',
    label: '+91 98450-12399',
    type: 'phone',
    details: {
      Subscriber: 'Raju Fake Identity',
      TowerLocation: 'Silk Board Junction Tower 4',
      CallFrequency: '34 calls to Hawala Agent'
    }
  },
  {
    id: 'node-p2',
    label: '+91 97312-88001',
    type: 'phone',
    details: {
      Subscriber: 'Encrypted Burner SIM',
      Location: 'Bellandur Flyover',
      CallFrequency: 'Active during 3 burglary timeframes'
    }
  },
  {
    id: 'node-b1',
    label: 'Karnataka Bank A/C #884102',
    type: 'bank',
    details: {
      AccountHolder: 'Shree Sai Logistics (Shell Corp)',
      Branch: 'MG Road Bengaluru',
      FlowVolume: '₹ 3.4 Crores in 48 Hours'
    }
  },
  {
    id: 'node-v1',
    label: 'KA-01-MJ-9912 (Mahindra Thar)',
    type: 'vehicle',
    details: {
      RegisteredTo: 'Nagaraj Gowda',
      FastagAlerts: 'Attibele Toll Plaza & Nelamangala',
      Status: 'Implicated in 2 Escape Routes'
    }
  },
  {
    id: 'node-l1',
    label: 'Koramangala Safehouse B-12',
    type: 'location',
    details: {
      Address: '#142, 8th Main, Koramangala 3rd Block',
      Surveillance: 'CCTV Captured suspicious movement',
      RaidedBy: 'Special Crime Branch'
    }
  },
  {
    id: 'node-a1',
    label: 'Anand "Micro" Kumar',
    type: 'associate',
    gangId: 'gang-02',
    color: '#f59e0b',
    details: {
      Relation: 'Technical Locksmith & Fence',
      Location: 'Rajajinagar, Bengaluru'
    }
  }
];

export const NETWORK_LINKS: NetworkLink[] = [
  { source: 'node-c1', target: 'node-fir1', relation: 'Primary Accused', confidence: 96 },
  { source: 'node-c1', target: 'node-v1', relation: 'Vehicle Owner', confidence: 99 },
  { source: 'node-c1', target: 'node-p2', relation: 'CDR Handset Match', confidence: 92 },
  { source: 'node-c1', target: 'node-a1', relation: 'Frequent Associate', confidence: 89 },
  { source: 'node-a1', target: 'node-l1', relation: 'Safehouse Custodian', confidence: 91 },
  { source: 'node-v1', target: 'node-l1', relation: 'Spotted at Location', confidence: 95 },
  { source: 'node-c2', target: 'node-fir2', relation: 'Phishing Architect', confidence: 94 },
  { source: 'node-c2', target: 'node-b1', relation: 'Beneficiary Account Operator', confidence: 97 },
  { source: 'node-p1', target: 'node-c2', relation: 'Call Records', confidence: 88 },
  { source: 'node-p1', target: 'node-b1', relation: 'OTP Intercept Number', confidence: 93 },
  { source: 'node-c3', target: 'node-b1', relation: 'Hawala Transfer Wire', confidence: 85 }
];

export const FINANCIAL_TRANSACTIONS: FinancialTransaction[] = [
  {
    id: 'tx-01',
    txHash: '0x8f22a...981c',
    senderName: 'Vanguard Cyber Tech (Shell)',
    senderAccount: 'HDFC-88200192',
    receiverName: 'Karnataka Traders Ltd',
    receiverAccount: 'SBI-90211822',
    amountINR: 4500000,
    bankName: 'HDFC Bank Whitefield',
    timestamp: '2026-07-21 14:22:10',
    riskScore: 94,
    flagReason: 'Layered shell company transfer following phishing outbreak',
    status: 'Frozen'
  },
  {
    id: 'tx-02',
    txHash: '0x3c911...440f',
    senderName: 'Shahid "Cipher" Ahmed',
    senderAccount: 'ICICI-4412098',
    receiverName: 'Apex Hawala Broker',
    receiverAccount: 'CANARA-1109281',
    amountINR: 12500000,
    bankName: 'Canara Bank Mysuru',
    timestamp: '2026-07-20 22:15:40',
    riskScore: 98,
    flagReason: 'Rapid multi-hop high value withdrawal outside business hours',
    status: 'Under Investigation'
  },
  {
    id: 'tx-03',
    txHash: '0x12a90...b892',
    senderName: 'Oceanic Shipping Corp',
    senderAccount: 'AXIS-3019283',
    receiverName: 'Ramesh "Rudra" Patil',
    receiverAccount: 'KGB-771092',
    amountINR: 8200000,
    bankName: 'Axis Bank Mangaluru',
    timestamp: '2026-07-19 11:05:12',
    riskScore: 89,
    flagReason: 'Maritime invoice mismatch detected by AI AML engine',
    status: 'Flagged'
  },
  {
    id: 'tx-04',
    txHash: '0x90a11...e123',
    senderName: 'Shadow Ring Fence A/C',
    senderAccount: 'BOI-992019',
    receiverName: 'Anand Kumar Locksmiths',
    receiverAccount: 'PNB-331029',
    amountINR: 850000,
    bankName: 'Bank of India Rajajinagar',
    timestamp: '2026-07-18 09:40:00',
    riskScore: 82,
    flagReason: 'Frequent structured cash deposits under ₹ 100,000 threshold',
    status: 'Under Investigation'
  }
];

export const FORECAST_DATA: CrimeForecastData[] = [
  {
    district: 'Bengaluru Urban',
    currentCrimeIndex: 82,
    forecastedCrimeIndex: 89,
    weeklySurgeProb: 88,
    predictedHotspots: ['Koramangala 5th Block', 'Whitefield IT Park', 'Electronic City Phase 1'],
    seasonalTrend: 'Cyber Phishing & Vehicle Burglaries peak ahead of salary weekend',
    recommendedPatrols: 14,
    gangAlert: 'CRITICAL: Shadow Ring Syndicate likely targeting unmonitored tech parks'
  },
  {
    district: 'Hubballi-Dharwad',
    currentCrimeIndex: 65,
    forecastedCrimeIndex: 74,
    weeklySurgeProb: 76,
    predictedHotspots: ['Old Hubli Bus Stand', 'Gokul Road Junction'],
    seasonalTrend: 'Commercial extortion and inter-gang conflicts during festival transit',
    recommendedPatrols: 8,
    gangAlert: 'WARNING: Deccan Extortion Front movement recorded near border toll'
  },
  {
    district: 'Mysuru',
    currentCrimeIndex: 54,
    forecastedCrimeIndex: 61,
    weeklySurgeProb: 62,
    predictedHotspots: ['Devaraja Market', 'Nazarbad PS Boundary'],
    seasonalTrend: 'Tourism heritage fraud and pickpocketing spikes',
    recommendedPatrols: 6,
    gangAlert: 'MODERATE: Isolated fake investment scam rings operating from rented apartments'
  },
  {
    district: 'Mangaluru',
    currentCrimeIndex: 58,
    forecastedCrimeIndex: 68,
    weeklySurgeProb: 71,
    predictedHotspots: ['Panambur Port Road', 'Ullal Coastal Stretch'],
    seasonalTrend: 'Coastal smuggling attempt during low tide monsoon windows',
    recommendedPatrols: 9,
    gangAlert: 'HIGH: Coastal Syndicate vessel tracking matches suspicious AIS dropouts'
  }
];

export const OFFENDER_PROFILES: OffenderProfileData[] = [
  {
    id: 'off-01',
    name: 'Nagaraj Gowda',
    alias: 'Snake Nagaraj',
    age: 38,
    gender: 'Male',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    riskScore: 92,
    recidivismProbability: 89,
    modusOperandi: 'Night commercial forced entry using signal jammers and hydraulic cutters. Escapes on stolen high-power motorbikes via border highways.',
    threatLevel: 'EXTREME',
    totalFirs: 14,
    sociologicalInsights: {
      education: 'Undergraduate Dropout (Polytechnic)',
      employmentStatus: 'Unemployed / Full-time Offender',
      economicStressIndex: 78,
      urbanRuralOrigin: 'Semi-Urban Migration (Mandya to Bengaluru)',
      migrationHistory: 'Moved to Outer Bengaluru in 2018 following local agrarian debt.',
      socialRiskFactors: [
        'Peer influence in illegal vehicle scrap yards',
        'Substance dependence',
        'Financial stress from family medical liabilities',
        'Repeated failure in rehabilitation programs'
      ]
    },
    crimeTimeline: [
      { year: 2021, firNo: 'FIR-2021-1029', offense: 'House Breaking by Night (IPC 457)', location: 'Mandya Town PS', status: 'Convicted (Served 18 Mo)' },
      { year: 2023, firNo: 'FIR-2023-4412', offense: 'Grand Larceny & Vehicle Theft', location: 'Kengeri PS, Bengaluru', status: 'Bail Granted' },
      { year: 2025, firNo: 'FIR-2025-9920', offense: 'Commercial Jewelry Break-in', location: 'Mysuru City PS', status: 'Absconding' },
      { year: 2026, firNo: 'FIR-2026-89412', offense: 'Whitefield Bank Lock Breach', location: 'Whitefield PS', status: 'Active Warrant' }
    ]
  },
  {
    id: 'off-02',
    name: 'Shahid Ahmed',
    alias: 'Cipher Shahid',
    age: 29,
    gender: 'Male',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    riskScore: 88,
    recidivismProbability: 82,
    modusOperandi: 'Deploys spear-phishing APKs via WhatsApp targeting senior citizens. Operates mule accounts across multiple Karnataka cooperative banks.',
    threatLevel: 'HIGH',
    totalFirs: 9,
    sociologicalInsights: {
      education: 'B.Sc Computer Science (Expelled)',
      employmentStatus: 'Contract Freelancer',
      economicStressIndex: 62,
      urbanRuralOrigin: 'Urban (Hubballi city)',
      migrationHistory: 'Relocated to Electronic City Bengaluru in 2022.',
      socialRiskFactors: [
        'High technical skill paired with financial impatience',
        'Involvement in dark-net crypto Telegram groups',
        'Lack of parental oversight'
      ]
    },
    crimeTimeline: [
      { year: 2023, firNo: 'FIR-2023-0192', offense: 'Identity Theft & Phishing (IT Act 66C)', location: 'Hubballi Cyber PS', status: 'Charge Sheet Filed' },
      { year: 2024, firNo: 'FIR-2024-8810', offense: 'ATM Skimming Syndicate', location: 'Cyber Crime PS Bengaluru', status: 'On Probation' },
      { year: 2026, firNo: 'FIR-2026-78102', offense: 'Multi-Crore Investment App Scam', location: 'Mysuru Cyber PS', status: 'Primary Suspect' }
    ]
  }
];

export const AUDIT_LOGS: AuditLogItem[] = [
  { id: 'log-101', timestamp: '2026-07-22 08:01:14', user: 'Insp. V. Kumar (B-402)', role: 'Investigator', action: 'Queried CDR & IMEI correlation for FIR-2026-89412', district: 'Bengaluru Urban', ipAddress: '10.142.8.45', status: 'SUCCESS' },
  { id: 'log-102', timestamp: '2026-07-22 07:54:20', user: 'Dr. S. Patil', role: 'Crime Analyst', action: 'Generated Monthly Hotspot Clustering Report', district: 'Statewide Karnataka', ipAddress: '10.142.12.90', status: 'SUCCESS' },
  { id: 'log-103', timestamp: '2026-07-22 07:42:01', user: 'SP K. Raghavan', role: 'Supervisor', action: 'Approved High-Risk Gang Arrest Warrant Request', district: 'Belagavi Range', ipAddress: '10.142.1.12', status: 'SUCCESS' },
  { id: 'log-104', timestamp: '2026-07-22 06:12:55', user: 'Unverified Account #881', role: 'Investigator', action: 'Attempted export of financial transaction ledger', district: 'Mangaluru', ipAddress: '192.168.4.11', status: 'FLAGGED' }
];

export const DEMO_USERS: UserAccount[] = [
  { id: 'usr-1', name: 'Insp. Vikram Kumar', badgeNumber: 'KSP-IND-8841', role: 'Investigator', district: 'Bengaluru Urban', email: 'v.kumar@ksp.gov.in', status: 'ACTIVE', lastLogin: '2026-07-22 08:01' },
  { id: 'usr-2', name: 'Dr. Sunita Patil', badgeNumber: 'KSP-ANA-201', role: 'Crime Analyst', district: 'State HQ Bengaluru', email: 's.patil@ksp.gov.in', status: 'ACTIVE', lastLogin: '2026-07-22 07:54' },
  { id: 'usr-3', name: 'Superintendent K. Raghavan', badgeNumber: 'IPS-KSP-044', role: 'Supervisor', district: 'Belagavi Range', email: 'k.raghavan@ksp.gov.in', status: 'ACTIVE', lastLogin: '2026-07-22 07:42' },
  { id: 'usr-4', name: 'Director General P. Reddy', badgeNumber: 'IPS-KSP-001', role: 'Policymaker', district: 'DG HQ Bengaluru', email: 'dg.reddy@ksp.gov.in', status: 'ACTIVE', lastLogin: '2026-07-21 19:30' },
  { id: 'usr-5', name: 'Admin Ramesh Naik', badgeNumber: 'KSP-SYS-999', role: 'System Administrator', district: 'IT Cell Bengaluru', email: 'r.naik@ksp.gov.in', status: 'ACTIVE', lastLogin: '2026-07-22 06:00' }
];

export const CHART_TREND_DATA = [
  { year: '2021', ViolentCrimes: 8400, PropertyCrimes: 19200, CyberCrimes: 4100, FinancialFrauds: 3200 },
  { year: '2022', ViolentCrimes: 7900, PropertyCrimes: 18500, CyberCrimes: 6400, FinancialFrauds: 4800 },
  { year: '2023', ViolentCrimes: 7400, PropertyCrimes: 17800, CyberCrimes: 9800, FinancialFrauds: 7100 },
  { year: '2024', ViolentCrimes: 6800, PropertyCrimes: 16900, CyberCrimes: 14200, FinancialFrauds: 10500 },
  { year: '2025', ViolentCrimes: 6200, PropertyCrimes: 15400, CyberCrimes: 19800, FinancialFrauds: 14900 },
  { year: '2026 (YTD)', ViolentCrimes: 2800, PropertyCrimes: 7100, CyberCrimes: 11200, FinancialFrauds: 8400 },
];

export const DEMOGRAPHIC_VICTIMS = [
  { ageGroup: '18 - 25', Male: 24, Female: 38, Other: 2 },
  { ageGroup: '26 - 35', Male: 42, Female: 40, Other: 3 },
  { ageGroup: '36 - 50', Male: 55, Female: 32, Other: 1 },
  { ageGroup: '51 - 65', Male: 38, Female: 28, Other: 0 },
  { ageGroup: '65+', Male: 22, Female: 18, Other: 0 },
];

export const DEMOGRAPHIC_ACCUSED = [
  { ageGroup: '15 - 20', Percentage: 18, Label: 'Juvenile & First-Time' },
  { ageGroup: '21 - 30', Percentage: 52, Label: 'Prime Offender Group' },
  { ageGroup: '31 - 40', Percentage: 22, Label: 'Syndicate Leaders' },
  { ageGroup: '41 - 50', Percentage: 6, Label: 'White Collar / Hawala' },
  { ageGroup: '50+', Percentage: 2, Label: 'Organized Crime Mentors' },
];

export const SUGGESTED_QUESTIONS = [
  { en: 'Show burglaries in Bengaluru last month.', kn: 'ಕಳೆದ ತಿಂಗಳು ಬೆಂಗಳೂರಿನಲ್ಲಿ ನಡೆದ ಕನ್ನಗಳ್ಳತನದ ವಿವರ ತೋರಿಸಿ.' },
  { en: 'Find repeat offenders.', kn: 'ಪುನರಾವರ್ತಿತ ಅಪರಾಧಿಗಳನ್ನು ಪತ್ತೆ ಮಾಡಿ.' },
  { en: 'Crimes involving the same phone number.', kn: 'ಒಂದೇ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಲಿಂಕ್ ಆಗಿರುವ ಅಪರಾಧಗಳನ್ನು ಹುಡುಕಿ.' },
  { en: 'Show FIR status.', kn: 'ಎಫ್‌ಐಆರ್ ಪ್ರಸ್ತುತ ಸ್ಥಿತಿಯನ್ನು ತೋರಿಸಿ.' },
  { en: 'Compare crime trends over five years.', kn: 'ಐದು ವರ್ಷಗಳ ಅಪರಾಧ ಪ್ರವೃತ್ತಿಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ.' }
];
