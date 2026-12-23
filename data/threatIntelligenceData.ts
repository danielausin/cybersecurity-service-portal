import { 
    ThreatProfile, 
    NewCyberCampaign,
    TargetSystem,
    AttackedCompany,
    ProactiveThreatHunt,
    ProactiveHuntMetrics,
    CompromisedAsset,
    StolenCredential,
    MaliciousDomain,
    DetectedMalware,
    BudgetRiskTrendPoint,
    ThreatMaturityDetail,
    PlatformUseCases,
    IsoControlTtpMapping,
    NistControlTtpMapping,
    ComplianceFrameworkCoverage,
    IsmsCriticalAsset,
    RuleDeploymentProject,
    IsmsBudgetItem,
    DocumentationItem,
    ProviderAnalysis,
    RiskTreatmentProject,
    RiskBudgetTrendPoint,
    ThreatIntelFinancialTrendPoint,
    ServiceLineLossTrendPoint,
    NegativeImpactScenario
} from '../types';

const generateCredentials = (count: number): StolenCredential[] => {
    const creds: StolenCredential[] = [];
    const domains = ['financialcorp.es', 'global-bank.com', 'secure-finance.net', 'e-com-partner.net', 'callcenter-support.org'];
    const users = ['john.doe', 'jane.smith', 'admin', 'support', 'test.user', 'm.jones', 's.williams', 'd.brown', 'l.miller', 'c.davis', 'r.garcia', 'p.rodriguez'];
    for (let i = 0; i < count; i++) {
        const user = users[i % users.length] + (i >= users.length ? Math.floor(i / users.length) : '');
        const domain = domains[i % domains.length];
        creds.push({
            credential: `${user}@${domain}`,
            source: i % 3 === 0 ? 'Telegram Channel' : i % 3 === 1 ? 'Deep Web Forum' : 'Dark Web Marketplace',
        });
    }
    return creds;
};

const generateDomains = (count: number): MaliciousDomain[] => {
    const domains: MaliciousDomain[] = [];
    const prefixes = ['secure', 'login', 'portal', 'account', 'update', 'verify', 'auth', 'support', 'service', 'payment', 'transfer', 'billing'];
    const tlds = ['.com', '.net', '.info', '.xyz', '.online', '.live', '.top', '.cc'];
    for (let i = 0; i < count; i++) {
        domains.push({
            domain: `fin-corp-${prefixes[i % prefixes.length]}${i}${tlds[i % tlds.length]}`,
            status: i % 4 === 0 ? 'Sinkholed' : 'Active',
        });
    }
    return domains;
};

const generateMalware = (count: number): DetectedMalware[] => {
    const malwareList: DetectedMalware[] = [];
    const names = ['TrickBot', 'Emotet', 'QakBot', 'CobaltStrike', 'IcedID', 'BazarLoader', 'Dridex', 'Ryuk', 'Conti', 'REvil', 'LockBit', 'Ursnif'];
    for (let i = 0; i < count; i++) {
        malwareList.push({
            name: `${names[i % names.length]} variant #${i + 1}`,
            hash: [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''), // SHA-256
        });
    }
    return malwareList;
};

const initialPotentialLoss = 3500000;

const riskBudgetTrendData: RiskBudgetTrendPoint[] = [
  { month: 'Jan', riskTreatmentCost: 5000, riskReductionImpact: 25000, potentialLoss: 3475000, revenue: 7000000, initialPotentialLoss },
  { month: 'Feb', riskTreatmentCost: 8000, riskReductionImpact: 65000, potentialLoss: 3435000, revenue: 7000000, initialPotentialLoss },
  { month: 'Mar', riskTreatmentCost: 12000, riskReductionImpact: 125000, potentialLoss: 3375000, revenue: 7000000, initialPotentialLoss },
  { month: 'Apr', riskTreatmentCost: 15000, riskReductionImpact: 200000, potentialLoss: 3300000, revenue: 7000000, initialPotentialLoss },
  { month: 'May', riskTreatmentCost: 18000, riskReductionImpact: 290000, potentialLoss: 3210000, revenue: 7000000, initialPotentialLoss },
  { month: 'Jun', riskTreatmentCost: 20000, riskReductionImpact: 390000, potentialLoss: 3110000, revenue: 7000000, initialPotentialLoss },
];

export const financialsByServiceLineTrend: ThreatIntelFinancialTrendPoint[] = [
  { month: 'Jan', budgetConsumption: 12500, riskReduction: 50000, potentialLoss: 7000000, ecommerceRevenue: 1000000, callCenterRevenue: 2000000, mobileAppRevenue: 4000000 },
  { month: 'Feb', budgetConsumption: 12500, riskReduction: 75000, potentialLoss: 6925000, ecommerceRevenue: 1000000, callCenterRevenue: 2000000, mobileAppRevenue: 4000000 },
  { month: 'Mar', budgetConsumption: 13000, riskReduction: 110000, potentialLoss: 6815000, ecommerceRevenue: 1000000, callCenterRevenue: 2000000, mobileAppRevenue: 4000000 },
  { month: 'Apr', budgetConsumption: 14000, riskReduction: 150000, potentialLoss: 6665000, ecommerceRevenue: 1000000, callCenterRevenue: 2000000, mobileAppRevenue: 4000000 },
  { month: 'May', budgetConsumption: 14500, riskReduction: 220000, potentialLoss: 6445000, ecommerceRevenue: 1000000, callCenterRevenue: 2000000, mobileAppRevenue: 4000000 },
  { month: 'Jun', budgetConsumption: 15000, riskReduction: 300000, potentialLoss: 6145000, ecommerceRevenue: 1000000, callCenterRevenue: 2000000, mobileAppRevenue: 4000000 },
];

const ECOMMERCE_MONTHLY_REVENUE = 1000000;
const CALL_CENTER_MONTHLY_REVENUE = 2000000;
const MOBILE_APP_MONTHLY_REVENUE = 4000000;

const ecommerceDailyLoss = ECOMMERCE_MONTHLY_REVENUE / 30;
const callCenterDailyLoss = CALL_CENTER_MONTHLY_REVENUE / 30;
const mobileAppDailyLoss = MOBILE_APP_MONTHLY_REVENUE / 30;

export const serviceLinePotentialLossTrend: ServiceLineLossTrendPoint[] = [
  { month: 'Jan', budget: 12500, ecommerceLoss: ecommerceDailyLoss, callCenterLoss: callCenterDailyLoss, mobileAppLoss: mobileAppDailyLoss },
  { month: 'Feb', budget: 12500, ecommerceLoss: ecommerceDailyLoss, callCenterLoss: callCenterDailyLoss, mobileAppLoss: mobileAppDailyLoss },
  { month: 'Mar', budget: 13000, ecommerceLoss: ecommerceDailyLoss, callCenterLoss: callCenterDailyLoss, mobileAppLoss: mobileAppDailyLoss },
  { month: 'Apr', budget: 14000, ecommerceLoss: ecommerceDailyLoss, callCenterLoss: callCenterDailyLoss, mobileAppLoss: mobileAppDailyLoss },
  { month: 'May', budget: 14500, ecommerceLoss: ecommerceDailyLoss, callCenterLoss: callCenterDailyLoss, mobileAppLoss: mobileAppDailyLoss },
  { month: 'Jun', budget: 15000, ecommerceLoss: ecommerceDailyLoss, callCenterLoss: callCenterDailyLoss, mobileAppLoss: mobileAppDailyLoss },
];

const aiNegativeImpactScenarios: {
    agentName: string;
    description: string;
    scenarios: NegativeImpactScenario[];
} = {
    agentName: "AI-Powered Attack Vector Impact Analyzer",
    description: "This AI agent analyzes CTI and asset criticality to model the financial impact of the Top 5 most probable attack vectors against the organization. This quantifies risk and helps prioritize defensive investments.",
    scenarios: [
        {
            id: 1,
            vectorName: "Phishing & Spearphishing",
            vectorDescription: "Attackers send targeted emails with malicious links or attachments to trick employees into revealing credentials or installing malware. This remains the primary initial access vector for ransomware and data breaches.",
            ttps: [
                { id: "T1566", name: "Phishing" },
                { id: "T1204.002", name: "Malicious File" },
                { id: "T1059.001", name: "PowerShell" }
            ],
            targetAssets: ["CORP-WS-FINANCE-01", "User-PC-42", "jane.smith@financialcorp.es"],
            potentialLoss: {
                ecommerce: 1.5 * ecommerceDailyLoss,
                callCenter: 1.5 * callCenterDailyLoss,
                mobileApp: 0.5 * mobileAppDailyLoss,
                total: (1.5 * ecommerceDailyLoss) + (1.5 * callCenterDailyLoss) + (0.5 * mobileAppDailyLoss)
            }
        },
        {
            id: 2,
            vectorName: "Cloud Account Compromise",
            vectorDescription: "Attackers gain unauthorized access to cloud accounts (GCP, Azure) through stolen credentials, weak passwords, or misconfigured IAM policies, leading to data exfiltration or resource hijacking.",
            ttps: [
                { id: "T1078.004", name: "Cloud Accounts" },
                { id: "T1530", name: "Data from Cloud Storage Object" },
                { id: "T1567", name: "Exfiltration Over Web Service" }
            ],
            targetAssets: ["GCP-STORAGE-MOBILE-APP", "AZ-AD-TENANT-ADMIN", "ECOM-CUSTOMER-DATA-BUCKET"],
            potentialLoss: {
                ecommerce: 50000,
                callCenter: 75000,
                mobileApp: 450000,
                total: 575000
            }
        },
        {
            id: 3,
            vectorName: "Exploitation of Public-Facing Applications",
            vectorDescription: "Attackers exploit vulnerabilities (e.g., Log4Shell, SQLi, RCE) in internet-facing web servers, APIs, or VPN gateways to gain initial access to the internal network.",
            ttps: [
                { id: "T1190", name: "Exploit Public-Facing Application" },
                { id: "T1059.003", name: "Windows Command Shell" },
                { id: "T1071.001", name: "Web Protocols" }
            ],
            targetAssets: ["ECOM-WEB-SERVER-01", "corp-vpn-gateway", "Mobile API Gateway"],
            potentialLoss: {
                ecommerce: 3 * ecommerceDailyLoss,
                callCenter: 1 * callCenterDailyLoss,
                mobileApp: 2 * mobileAppDailyLoss,
                total: (3 * ecommerceDailyLoss) + (1 * callCenterDailyLoss) + (2 * mobileAppDailyLoss)
            }
        },
        {
            id: 4,
            vectorName: "Ransomware Deployment",
            vectorDescription: "After gaining access, attackers deploy ransomware to encrypt critical files and servers, demanding a ransom for decryption keys and causing significant business downtime across all service lines.",
            ttps: [
                { id: "T1486", name: "Data Encrypted for Impact" },
                { id: "T1003.001", name: "LSASS Memory Dump" },
                { id: "T1021.002", name: "SMB/Windows Admin Shares" }
            ],
            targetAssets: ["SRV-DC01", "ONPREM-DB-CUSTOMER-DATA", "AZ-VM-CALLCENTER-DB-01"],
            potentialLoss: {
                ecommerce: 5 * ecommerceDailyLoss,
                callCenter: 5 * callCenterDailyLoss,
                mobileApp: 3 * mobileAppDailyLoss,
                total: (5 * ecommerceDailyLoss) + (5 * callCenterDailyLoss) + (3 * mobileAppDailyLoss)
            }
        },
        {
            id: 5,
            vectorName: "Credential Dumping & Lateral Movement",
            vectorDescription: "Attackers extract credentials (passwords, hashes, tokens) from compromised systems and use them to move laterally across the network, escalate privileges, and access high-value data repositories.",
            ttps: [
                { id: "T1003", name: "OS Credential Dumping" },
                { id: "T1558", name: "Steal or Forge Kerberos Tickets" },
                { id: "T1550.003", name: "Pass the Hash" }
            ],
            targetAssets: ["WIN-DC-01", "CORP-WS-FINANCE-01", "dev-k8s-cluster"],
            potentialLoss: {
                ecommerce: 200000,
                callCenter: 50000,
                mobileApp: 150000,
                total: 400000
            }
        },
    ]
};


export const threatIntelligenceData: {
  threatProfile: ThreatProfile;
  threatMaturity: ThreatMaturityDetail[];
  platformUseCases: PlatformUseCases[];
  isoControlMappings: IsoControlTtpMapping[];
  nistControlMappings: NistControlTtpMapping[];
  isoFrameworkCoverage: ComplianceFrameworkCoverage[];
  nistFrameworkCoverage: ComplianceFrameworkCoverage[];
  ismsCriticalAssets: IsmsCriticalAsset[];
  documentationItems: DocumentationItem[];
  providerAnalyses: ProviderAnalysis[];
  riskTreatmentPlan: RiskTreatmentProject[];
  riskBudgetTrend: RiskBudgetTrendPoint[];
  newCyberCampaigns: NewCyberCampaign[];
  targetSystems: TargetSystem[];
  attackedCompanies: AttackedCompany[];
  proactiveThreatHunts: ProactiveThreatHunt[];
  proactiveHuntMetrics: ProactiveHuntMetrics;
  compromisedAssets: CompromisedAsset[];
  ruleDeploymentProjects: RuleDeploymentProject[];
  ismsBudget: IsmsBudgetItem[];
  advancedHuntsBudget: number;
  ctiServiceBudget: number;
  advancedHunts: { inProgress: number; cost: number; };
  deliverables: {
    stolenCredentials: StolenCredential[];
    maliciousDomains: MaliciousDomain[];
    detectedMalware: DetectedMalware[];
  };
  budgetRiskTrend: BudgetRiskTrendPoint[];
  financialsByServiceLineTrend: ThreatIntelFinancialTrendPoint[];
  serviceLinePotentialLossTrend: ServiceLineLossTrendPoint[];
  aiNegativeImpactScenarios: {
    agentName: string;
    description: string;
    scenarios: NegativeImpactScenario[];
  }
} = {
  threatProfile: {
    industry: 'Financial',
    location: 'Spain',
    cloudAssets: ['Google GCP', 'Azure'],
    campaigns: ['Silent Serpent', 'CloudBreach', 'Digital Drachma Heist', 'FINancial Storm', 'Euro Grift', 'Iberian Phish', 'Cobalt Cascade', 'Azure Sentinel Bypass', 'QakBot Resurgence', 'Dridex Drop', 'Lazarus Crossover'],
    actors: ['FIN7', 'APT28', 'Lazarus Group', 'Carbanak', 'TA505', 'Wizard Spider', 'Evil Corp', 'Sandworm', 'Cozy Bear', 'Fancy Bear', 'Magecart'],
    malware: ['TrickBot', 'BazarLoader', 'Cobalt Strike', 'QakBot', 'IcedID', 'Gozi', 'Dridex', 'Ryuk', 'Conti', 'REvil', 'Emotet']
  },
  threatMaturity: [
    {
      ttpId: 'T1566',
      ttpName: 'Phishing',
      actors: ['FIN7', 'APT28', 'TA505'],
      malware: ['TrickBot', 'BazarLoader', 'Gozi'],
      activatedRules: 18,
      availableRules: 25,
      ruleBreakdown: [
        { platform: 'Crowdstrike', activated: 8, available: 10, notActivated: ['Suspicious script execution from email', 'Phishing link clicked by high-priv user'] },
        { platform: 'Google SecOps', activated: 5, available: 7, notActivated: ['Mass internal phishing detected', 'Anomalous GEO for email link click'] },
        { platform: 'Azure Defender', activated: 5, available: 8, notActivated: ['Malicious URL click protection bypass', 'Phish delivered due to transport rule', 'User compromised via phishing'] },
      ],
      affectedSystems: [
        { name: 'GCP-VM-ECOM-PROD-01', edr: true, vm: true, inventoried: true, isCritical: true, serviceLine: 'e-commerce', inherentRisk: 'High', residualRisk: 'Medium', exposureScoring: 85, platformCriticality: 'High', residualRiskActual: 'Medium' },
        { name: 'AZ-VM-CALLCENTER-DB-01', edr: true, vm: true, inventoried: true, isCritical: true, serviceLine: 'call center', inherentRisk: 'High', residualRisk: 'Medium', exposureScoring: 70, platformCriticality: 'High', residualRiskActual: 'Low' },
        { name: 'CORP-WS-FINANCE-01', edr: true, vm: true, inventoried: true, isCritical: false, serviceLine: 'N/A', inherentRisk: 'Medium', residualRisk: 'Low', exposureScoring: 40, platformCriticality: 'Medium', residualRiskActual: 'Low' },
        { name: 'CORP-WS-MARKETING-05', edr: true, vm: false, inventoried: true, isCritical: false, serviceLine: 'N/A', inherentRisk: 'Medium', residualRisk: 'Low', exposureScoring: 35, platformCriticality: 'Low', residualRiskActual: 'Low' },
        { name: 'ECOM-WEB-SERVER-01', edr: true, vm: true, inventoried: true, isCritical: true, serviceLine: 'e-commerce', inherentRisk: 'High', residualRisk: 'Medium', exposureScoring: 80, platformCriticality: 'High', residualRiskActual: 'Medium' },
      ]
    },
    {
      ttpId: 'T1078.004',
      ttpName: 'Cloud Accounts',
      actors: ['Lazarus Group', 'Wizard Spider'],
      malware: ['N/A'],
      activatedRules: 9,
      availableRules: 18,
       ruleBreakdown: [
        { platform: 'Crowdstrike', activated: 1, available: 3, notActivated: ['Cloud instance credential theft', 'Suspicious activity on Cloud API'] },
        { platform: 'Google SecOps', activated: 4, available: 7, notActivated: ['Cross-project API Abuse', 'Suspicious Cloud Function Trigger', 'GCP instance with Tor traffic'] },
        { platform: 'Azure Defender', activated: 4, available: 8, notActivated: ['Impossible Travel Alert', 'Password Spray Attack on Cloud account', 'Anomalous Token Usage', 'Suspicious bulk resource creation'] },
      ],
      affectedSystems: [
         { name: 'GCP-STORAGE-MOBILE-APP', edr: false, vm: false, inventoried: true, isCritical: true, serviceLine: 'mobile application', inherentRisk: 'High', residualRisk: 'High', exposureScoring: 90, platformCriticality: 'High', residualRiskActual: 'High' },
         { name: 'AZ-AD-TENANT-ADMIN', edr: false, vm: false, inventoried: true, isCritical: true, serviceLine: 'N/A', inherentRisk: 'High', residualRisk: 'Medium', exposureScoring: 30, platformCriticality: 'High', residualRiskActual: 'Low' },
         { name: 'GCP-IAM-DEV-ROLE-01', edr: false, vm: false, inventoried: true, isCritical: false, serviceLine: 'N/A', inherentRisk: 'High', residualRisk: 'Medium', exposureScoring: 75, platformCriticality: 'High', residualRiskActual: 'Medium' },
         { name: 'ECOM-API-GATEWAY', edr: false, vm: true, inventoried: true, isCritical: true, serviceLine: 'e-commerce', inherentRisk: 'High', residualRisk: 'Medium', exposureScoring: 82, platformCriticality: 'High', residualRiskActual: 'Medium'},
         { name: 'CALLCENTER-RECORDING-STORAGE', edr: false, vm: false, inventoried: true, isCritical: true, serviceLine: 'call center', inherentRisk: 'High', residualRisk: 'High', exposureScoring: 88, platformCriticality: 'High', residualRiskActual: 'High'},
      ]
    },
    {
      ttpId: 'T1213',
      ttpName: 'Data from Information Repositories',
      actors: ['Carbanak', 'Evil Corp'],
      malware: ['Custom Scripts', 'Dridex'],
      activatedRules: 5,
      availableRules: 15,
      ruleBreakdown: [
        { platform: 'Crowdstrike', activated: 0, available: 3, notActivated: ['Access to sensitive files', 'Bulk file download from repo', 'Anomalous DB access'] },
        { platform: 'Google SecOps', activated: 3, available: 6, notActivated: ['Cloud Storage Exfiltration', 'Anomalous BigQuery Export', 'Anomalous DB access from new source'] },
        { platform: 'Azure Defender', activated: 2, available: 6, notActivated: ['Anomalous data extraction from storage', 'Anomalous export from SQL DB', 'Data exfiltration to untrusted IP'] },
      ],
      affectedSystems: [
        { name: 'ONPREM-DB-CUSTOMER-DATA', edr: false, vm: true, inventoried: false, isCritical: true, serviceLine: 'N/A', inherentRisk: 'Medium', residualRisk: 'Medium', exposureScoring: 25, platformCriticality: 'Medium', residualRiskActual: 'Medium' },
        { name: 'AZ-SQL-ECOM-DB', edr: false, vm: true, inventoried: true, isCritical: true, serviceLine: 'e-commerce', inherentRisk: 'High', residualRisk: 'High', exposureScoring: 88, platformCriticality: 'High', residualRiskActual: 'High' },
        { name: 'GCP-BIGQUERY-ANALYTICS', edr: false, vm: false, inventoried: true, isCritical: true, serviceLine: 'mobile application', inherentRisk: 'Medium', residualRisk: 'Medium', exposureScoring: 65, platformCriticality: 'Medium', residualRiskActual: 'Medium' },
        { name: 'ECOM-CUSTOMER-DATA-BUCKET', edr: false, vm: false, inventoried: true, isCritical: true, serviceLine: 'e-commerce', inherentRisk: 'High', residualRisk: 'High', exposureScoring: 92, platformCriticality: 'High', residualRiskActual: 'High'},
        { name: 'CALLCENTER-REPORTING-DB', edr: false, vm: true, inventoried: true, isCritical: true, serviceLine: 'call center', inherentRisk: 'Medium', residualRisk: 'Medium', exposureScoring: 68, platformCriticality: 'Medium', residualRiskActual: 'Medium'},
      ]
    },
  ],
  platformUseCases: [
    {
        platform: 'Crowdstrike',
        activated: ['Suspicious Process Chain', 'Credential Dumping Detection', 'Powershell with Encoded Command'],
        notActivated: ['Detection of LSASS access', 'Kerberoasting Detection', 'Suspicious script execution from email', 'Phishing link clicked by high-priv user', 'Cloud instance credential theft', 'Suspicious activity on Cloud API', 'Access to sensitive files', 'Bulk file download from repo', 'Anomalous DB access', 'Lateral Tool Transfer', 'Pass the Hash']
    },
    {
        platform: 'Google SecOps',
        activated: ['Anomalous IAM Activity', 'Cloud Storage Exfiltration', 'GCP Instance with Tor traffic'],
        notActivated: ['Cross-project API Abuse', 'Suspicious Cloud Function Trigger', 'Mass internal phishing detected', 'Anomalous GEO for email link click', 'Anomalous BigQuery Export', 'Anomalous DB access from new source', 'Exfiltration Over C2 Channel', 'Remote System Discovery']
    },
    {
        platform: 'Azure Defender',
        activated: ['Anomalous Sign-in from Unusual Location', 'Suspicious Role Assignment', 'Malicious IP Communication'],
        notActivated: ['Impossible Travel Alert', 'Password Spray Attack', 'Malicious URL click protection bypass', 'Phish delivered due to transport rule', 'User compromised via phishing', 'Anomalous Token Usage', 'Suspicious bulk resource creation', 'Anomalous data extraction from storage', 'Anomalous export from SQL DB', 'Data exfiltration to untrusted IP', 'Brute Force on VM', 'Unsecured Credentials in Code Repo']
    }
  ],
  isoControlMappings: [
    { controlId: 'A.12.1.2', controlName: 'Protection against Malware', ttpId: 'T1566', ttpName: 'Phishing', maturity: 72, impact: 'Improvement',
      ruleBreakdown: [
        { platform: 'Crowdstrike', activated: 8, available: 10, notActivated: [] },
        { platform: 'Google SecOps', activated: 5, available: 7, notActivated: [] },
        { platform: 'Azure Defender', activated: 5, available: 8, notActivated: [] },
      ]
    },
    { controlId: 'A.9.4.1', controlName: 'Limitation of access to information', ttpId: 'T1078.004', ttpName: 'Cloud Accounts', maturity: 50, impact: 'Improvement',
      ruleBreakdown: [
        { platform: 'Crowdstrike', activated: 1, available: 3, notActivated: [] },
        { platform: 'Google SecOps', activated: 4, available: 7, notActivated: [] },
        { platform: 'Azure Defender', activated: 4, available: 8, notActivated: [] },
      ]
    },
    { controlId: 'A.8.2.3', controlName: 'Information classification', ttpId: 'T1213', ttpName: 'Data from Repositories', maturity: 33, impact: 'Improvement',
       ruleBreakdown: [
        { platform: 'Crowdstrike', activated: 0, available: 3, notActivated: [] },
        { platform: 'Google SecOps', activated: 3, available: 6, notActivated: [] },
        { platform: 'Azure Defender', activated: 2, available: 6, notActivated: [] },
      ]
    },
  ],
  nistControlMappings: [
      { controlId: 'PR.AT-2', controlName: 'User Awareness Training', ttpId: 'T1566', ttpName: 'Phishing', maturity: 82, impact: 'Improvement' },
      { controlId: 'PR.AC-4', controlName: 'Access Control', ttpId: 'T1078.004', ttpName: 'Cloud Accounts', maturity: 60, impact: 'Improvement' },
      { controlId: 'DE.CM-8', controlName: 'Vulnerability Monitoring', ttpId: 'T1566', ttpName: 'Phishing', maturity: 82, impact: 'Improvement' },
      { controlId: 'ID.AM-1', controlName: 'Asset Management', ttpId: 'T1213', ttpName: 'Data from Repositories', maturity: 42, impact: 'Improvement' },
  ],
  isoFrameworkCoverage: [
    { subject: 'A.5 Org. Controls', maturity: 85, potentialMaturity: 90, fullMark: 100 },
    { subject: 'A.6 People Controls', maturity: 90, potentialMaturity: 95, fullMark: 100 },
    { subject: 'A.7 Physical Controls', maturity: 70, potentialMaturity: 75, fullMark: 100 },
    { subject: 'A.8 Tech. Controls', maturity: 65, potentialMaturity: 85, fullMark: 100 },
  ],
  nistFrameworkCoverage: [
      { subject: 'Identify', maturity: 80, potentialMaturity: 90, fullMark: 100 },
      { subject: 'Protect', maturity: 65, potentialMaturity: 80, fullMark: 100 },
      { subject: 'Detect', maturity: 88, potentialMaturity: 95, fullMark: 100 },
      { subject: 'Respond', maturity: 72, potentialMaturity: 85, fullMark: 100 },
      { subject: 'Recover', maturity: 60, potentialMaturity: 75, fullMark: 100 },
  ],
  ismsCriticalAssets: [
    { name: 'GCP-VM-ECOM-PROD-01', typology: 'Windows', serviceLine: 'e-commerce', inherentRisk: { c: 'High', i: 'High', a: 'High' }, residualRisk: { c: 'Medium', i: 'Low', a: 'Low' }, campaigns: ['Silent Serpent'], ttps: ['T1566'], detectionRules: { activated: 18, available: 22 }, riskAnalysisStatus: 'Completed' },
    { name: 'AZ-VM-CALLCENTER-DB-01', typology: 'Windows', serviceLine: 'call center', inherentRisk: { c: 'High', i: 'High', a: 'High' }, residualRisk: { c: 'Low', i: 'Low', a: 'Low' }, campaigns: ['Silent Serpent'], ttps: ['T1566'], detectionRules: { activated: 22, available: 22 }, riskAnalysisStatus: 'Completed' },
    { name: 'GCP-STORAGE-MOBILE-APP', typology: 'Cloud Service', serviceLine: 'mobile application', inherentRisk: { c: 'High', i: 'Medium', a: 'High' }, residualRisk: { c: 'Medium', i: 'Medium', a: 'Medium' }, campaigns: ['CloudBreach'], ttps: ['T1078.004'], detectionRules: { activated: 9, available: 15 }, riskAnalysisStatus: 'In Progress' },
    { name: 'ONPREM-DB-CUSTOMER-DATA', typology: 'Linux', serviceLine: 'N/A', inherentRisk: { c: 'High', i: 'High', a: 'Medium' }, residualRisk: { c: 'High', i: 'Medium', a: 'Low' }, campaigns: ['Digital Drachma Heist'], ttps: ['T1213'], detectionRules: { activated: 5, available: 12 }, riskAnalysisStatus: 'Completed' },
    { name: 'ECOM-WEB-SERVER-01', typology: 'Linux', serviceLine: 'e-commerce', inherentRisk: { c: 'Medium', i: 'High', a: 'High' }, residualRisk: { c: 'Low', i: 'Medium', a: 'Low' }, campaigns: ['Silent Serpent'], ttps: ['T1566'], detectionRules: { activated: 15, available: 20 }, riskAnalysisStatus: 'Completed' },
    { name: 'CALLCENTER-VOIP-GW', typology: 'Appliance', serviceLine: 'call center', inherentRisk: { c: 'Medium', i: 'Low', a: 'High' }, residualRisk: { c: 'Low', i: 'Low', a: 'Medium' }, campaigns: ['Digital Drachma Heist'], ttps: ['T1213'], detectionRules: { activated: 8, available: 14 }, riskAnalysisStatus: 'Pending' },
    { name: 'ECOM-PAYMENT-API', typology: 'Cloud Service', serviceLine: 'e-commerce', inherentRisk: { c: 'High', i: 'High', a: 'High' }, residualRisk: { c: 'Medium', i: 'Medium', a: 'Medium' }, campaigns: ['CloudBreach'], ttps: ['T1078.004'], detectionRules: { activated: 11, available: 18 }, riskAnalysisStatus: 'In Progress' },
    { name: 'CALLCENTER-CRM-APP', typology: 'Windows', serviceLine: 'call center', inherentRisk: { c: 'High', i: 'High', a: 'Medium' }, residualRisk: { c: 'Medium', i: 'Medium', a: 'Low' }, campaigns: ['Silent Serpent'], ttps: ['T1566'], detectionRules: { activated: 19, available: 25 }, riskAnalysisStatus: 'Completed' },
    { name: 'ECOM-PRODUCT-DB', typology: 'Linux', serviceLine: 'e-commerce', inherentRisk: { c: 'Medium', i: 'High', a: 'High' }, residualRisk: { c: 'Low', i: 'Medium', a: 'Low' }, campaigns: ['Digital Drachma Heist'], ttps: ['T1213'], detectionRules: { activated: 7, available: 13 }, riskAnalysisStatus: 'Completed' },
    { name: 'CALLCENTER-AGENT-VDI', typology: 'Windows', serviceLine: 'call center', inherentRisk: { c: 'Medium', i: 'Medium', a: 'High' }, residualRisk: { c: 'Low', i: 'Low', a: 'Medium' }, campaigns: ['Silent Serpent'], ttps: ['T1566'], detectionRules: { activated: 20, available: 24 }, riskAnalysisStatus: 'Pending' },
    { name: 'ECOM-CUSTOMER-DATA-BUCKET', typology: 'Cloud Service', serviceLine: 'e-commerce', inherentRisk: { c: 'High', i: 'High', a: 'Medium' }, residualRisk: { c: 'High', i: 'Medium', a: 'Medium' }, campaigns: ['CloudBreach'], ttps: ['T1078.004', 'T1213'], detectionRules: { activated: 12, available: 20 }, riskAnalysisStatus: 'Completed' },
    { name: 'MOBILE-APP-BACKEND-API', typology: 'Cloud Function', serviceLine: 'mobile application', inherentRisk: { c: 'High', i: 'High', a: 'High' }, residualRisk: { c: 'Medium', i: 'Medium', a: 'Low' }, campaigns: ['CloudBreach'], ttps: ['T1078.004'], detectionRules: { activated: 10, available: 16 }, riskAnalysisStatus: 'Completed' },
    { name: 'AZ-AD-TENANT-ADMIN', typology: 'Cloud Service', serviceLine: 'N/A', inherentRisk: { c: 'High', i: 'High', a: 'High' }, residualRisk: { c: 'Medium', i: 'Low', a: 'Low' }, campaigns: ['CloudBreach'], ttps: ['T1078.004'], detectionRules: { activated: 15, available: 20 }, riskAnalysisStatus: 'Completed' },
    { name: 'CALLCENTER-RECORDING-STORAGE', typology: 'Cloud Service', serviceLine: 'call center', inherentRisk: { c: 'High', i: 'Medium', a: 'Medium' }, residualRisk: { c: 'High', i: 'Medium', a: 'Low' }, campaigns: ['Digital Drachma Heist'], ttps: ['T1213'], detectionRules: { activated: 4, available: 12 }, riskAnalysisStatus: 'In Progress' },
    { name: 'WIN-DC-01', typology: 'Windows', serviceLine: 'N/A', inherentRisk: { c: 'High', i: 'High', a: 'High' }, residualRisk: { c: 'Low', i: 'Low', a: 'Low' }, campaigns: ['Silent Serpent'], ttps: ['T1566'], detectionRules: { activated: 24, available: 25 }, riskAnalysisStatus: 'Completed' },
    { name: 'PA-FW-EDGE', typology: 'Appliance', serviceLine: 'N/A', inherentRisk: { c: 'Medium', i: 'High', a: 'High' }, residualRisk: { c: 'Low', i: 'Medium', a: 'Low' }, campaigns: [], ttps: [], detectionRules: { activated: 18, available: 18 }, riskAnalysisStatus: 'Completed' },
    { name: 'CORP-VPN-GATEWAY', typology: 'Appliance', serviceLine: 'N/A', inherentRisk: { c: 'Medium', i: 'High', a: 'High' }, residualRisk: { c: 'Low', i: 'Medium', a: 'Low' }, campaigns: ['FINancial Storm'], ttps: ['T1110'], detectionRules: { activated: 9, available: 15 }, riskAnalysisStatus: 'Pending' },
    { name: 'ECOM-CDN-CONFIG', typology: 'Cloud Service', serviceLine: 'e-commerce', inherentRisk: { c: 'Medium', i: 'High', a: 'High' }, residualRisk: { c: 'Low', i: 'Medium', a: 'Low' }, campaigns: [], ttps: [], detectionRules: { activated: 8, available: 10 }, riskAnalysisStatus: 'Completed' },
    { name: 'MOBILE-PUSH-NOTIFICATION-SVC', typology: 'Cloud Service', serviceLine: 'mobile application', inherentRisk: { c: 'Low', i: 'Medium', a: 'High' }, residualRisk: { c: 'Low', i: 'Low', a: 'Medium' }, campaigns: ['CloudBreach'], ttps: ['T1078.004'], detectionRules: { activated: 5, available: 10 }, riskAnalysisStatus: 'Completed' },
    { name: 'CALLCENTER-REPORTING-DB', typology: 'Linux', serviceLine: 'call center', inherentRisk: { c: 'Medium', i: 'High', a: 'Medium' }, residualRisk: { c: 'Low', i: 'Medium', a: 'Low' }, campaigns: ['Digital Drachma Heist'], ttps: ['T1213'], detectionRules: { activated: 6, available: 14 }, riskAnalysisStatus: 'Completed' },
  ],
  documentationItems: [
    { name: 'Information Security Policy', type: 'Policy', status: 'Approved', cost: 0 },
    { name: 'Access Control Policy', type: 'Policy', status: 'Approved', cost: 0 },
    { name: 'Incident Management Policy', type: 'Policy', status: 'Pending Review', cost: 1200 },
    { name: 'Cryptography Policy', type: 'Policy', status: 'Drafted', cost: 1500 },
    { name: 'Supplier Relationship Policy', type: 'Policy', status: 'Approved', cost: 0 },
    { name: 'Asset Management Policy', type: 'Policy', status: 'Pending Review', cost: 1100 },
    { name: 'Data Classification Procedure', type: 'Procedure', status: 'Approved', cost: 0 },
    { name: 'User Access Review Procedure', type: 'Procedure', status: 'Drafted', cost: 2000 },
    { name: 'Vulnerability Management Procedure', type: 'Procedure', status: 'Pending Review', cost: 1800 },
    { name: 'Security Awareness Training Procedure', type: 'Procedure', status: 'Drafted', cost: 1600 },
    { name: 'Business Continuity Plan', type: 'Procedure', status: 'Pending Review', cost: 3500 },
    { name: 'Disaster Recovery Plan', type: 'Procedure', status: 'Drafted', cost: 4000 },
    { name: 'Change Management Procedure', type: 'Procedure', status: 'Approved', cost: 0 },
  ],
  providerAnalyses: [
      { providerName: 'External SOC Provider', status: 'In Progress', maturityScore: 75, summary: 'Reviewing incident response SLAs and reporting capabilities.'},
      { providerName: 'Cloud Hosting Provider (GCP)', status: 'Completed', maturityScore: 92, summary: 'Excellent compliance with shared responsibility model.'},
      { providerName: 'Cloud Hosting Provider (Azure)', status: 'Completed', maturityScore: 88, summary: 'Strong security posture, some recommendations for IAM.'},
      { providerName: 'Payment Gateway Provider', status: 'In Progress', maturityScore: 65, summary: 'Initial review of PCI-DSS compliance evidence.'},
      { providerName: 'Managed Firewall Service', status: 'Completed', maturityScore: 95, summary: 'Exceeds all contractual security requirements.'},
      { providerName: 'CRM Software Provider (SaaS)', status: 'Completed', maturityScore: 81, summary: 'Good security posture, data residency confirmed.'},
      { providerName: 'External Pentesting Firm', status: 'In Progress', maturityScore: 80, summary: 'Currently undergoing re-evaluation for contract renewal.'},
  ],
  riskTreatmentPlan: [
      { projectName: 'Implement MFA on all external services', serviceLine: 'e-commerce', schedule: 'Q3 2024', endDate: '30-Sep-2024', hours: 80, cost: 4800 },
      { projectName: 'Database Activity Monitoring Implementation', serviceLine: 'call center', schedule: 'Q3 2024', endDate: '31-Aug-2024', hours: 150, cost: 9000 },
      { projectName: 'Implement Code Scanning in CI/CD Pipeline', serviceLine: 'mobile application', schedule: 'Q3 2024', endDate: '20-Sep-2024', hours: 180, cost: 10800 },
      { projectName: 'Data Loss Prevention (DLP) for Endpoints', serviceLine: 'call center', schedule: 'Q4 2024', endDate: '30-Nov-2024', hours: 250, cost: 15000 },
      { projectName: 'Web Application Firewall (WAF) Tuning', serviceLine: 'e-commerce', schedule: 'Q3 2024', endDate: '15-Aug-2024', hours: 60, cost: 3600 },
      { projectName: 'Mobile App Penetration Test', serviceLine: 'mobile application', schedule: 'Q4 2024', endDate: '15-Oct-2024', hours: 100, cost: 6000 },
      { projectName: 'Cloud Security Posture Management (CSPM)', serviceLine: 'e-commerce', schedule: 'Q4 2024', endDate: '31-Oct-2024', hours: 120, cost: 7200 },
      { projectName: 'Phishing Simulation & Training', serviceLine: 'call center', schedule: 'Q3 2024', endDate: '30-Sep-2024', hours: 40, cost: 2400 },
      { projectName: 'API Security Gateway Implementation', serviceLine: 'mobile application', schedule: 'Q1 2025', endDate: '31-Jan-2025', hours: 200, cost: 12000 },
  ],
  riskBudgetTrend: riskBudgetTrendData,
  ruleDeploymentProjects: [
    {
      assetName: 'GCP-STORAGE-MOBILE-APP',
      serviceLine: 'mobile application',
      os: 'Cloud Service',
      impact: 'High',
      rulesToActivate: { crowdstrike: [], azureDefender: ['Impossible Travel Alert'], googleSecops: ['Cross-project API Abuse', 'Suspicious Cloud Function Trigger'] },
      cost: 12000,
      deadline: '31-Aug-2024'
    },
    {
      assetName: 'ONPREM-DB-CUSTOMER-DATA',
      serviceLine: 'N/A',
      os: 'Linux',
      impact: 'High',
      rulesToActivate: { crowdstrike: ['Detection of LSASS access'], azureDefender: [], googleSecops: ['Anomalous IAM Activity on DB service account'] },
      cost: 8500,
      deadline: '15-Sep-2024'
    },
    {
      assetName: 'ECOM-WEB-SERVER-01',
      serviceLine: 'e-commerce',
      os: 'Linux',
      impact: 'Medium',
      rulesToActivate: { crowdstrike: [], azureDefender: [], googleSecops: ['Mass internal phishing detected', 'Anomalous GEO for email link click'] },
      cost: 7000,
      deadline: '30-Sep-2024'
    },
    {
      assetName: 'CALLCENTER-CRM-APP',
      serviceLine: 'call center',
      os: 'Windows',
      impact: 'High',
      rulesToActivate: { crowdstrike: ['Suspicious script execution from email'], azureDefender: ['User compromised via phishing'], googleSecops: [] },
      cost: 11000,
      deadline: '15-Oct-2024'
    },
    {
      assetName: 'ECOM-PAYMENT-API',
      serviceLine: 'e-commerce',
      os: 'Cloud Service',
      impact: 'Critical',
      rulesToActivate: { crowdstrike: ['Cloud instance credential theft'], azureDefender: ['Anomalous Token Usage'], googleSecops: [] },
      cost: 15000,
      deadline: '31-Oct-2024'
    },
    {
      assetName: 'AZ-VM-CALLCENTER-DB-01',
      serviceLine: 'call center',
      os: 'Windows',
      impact: 'High',
      rulesToActivate: { crowdstrike: [], azureDefender: ['Data exfiltration to untrusted IP', 'Anomalous export from SQL DB'], googleSecops: [] },
      cost: 9500,
      deadline: '15-Nov-2024'
    },
  ],
  ismsBudget: [
      { item: 'ISMS Maintenance (ISO 27001)', category: 'Maintenance', cost: 90000, status: 'Annual' },
      { item: 'BIA - E-commerce Platform', category: 'BIA', status: 'In Progress', cost: 7500 },
      { item: 'BIA - Call Center Services', category: 'BIA', status: 'In Progress', cost: 9000 },
      { item: 'BIA - Mobile Application', category: 'BIA', status: 'Pending', cost: 8000 },
      { item: 'GAP - External SOC Provider', category: 'GAP Analysis', status: 'In Progress', cost: 4500 },
      { item: 'GAP - Payment Gateway', category: 'GAP Analysis', status: 'In Progress', cost: 6000 },
      { item: 'GAP - CRM SaaS Provider', category: 'GAP Analysis', status: 'Completed', cost: 3000 },
  ],
  newCyberCampaigns: [
    { campaignName: 'Silent Serpent', ttp: 'T1566 - Phishing', vendorFeed: 'Google TAG', detections: [{ platform: 'Google SecOps', enabled: 5, disabled: 2 }, { platform: 'Crowdstrike', enabled: 8, disabled: 1 }] },
    { campaignName: 'CloudBreach', ttp: 'T1078.004 - Cloud Accounts', vendorFeed: 'Microsoft MSTIC', detections: [{ platform: 'Azure Defender', enabled: 8, disabled: 1 }, { platform: 'Google SecOps', enabled: 4, disabled: 2 }] },
    { campaignName: 'IcedID Reloaded', ttp: 'T1059.001 - PowerShell', vendorFeed: 'Palo Alto Unit 42', detections: [{ platform: 'Crowdstrike', enabled: 12, disabled: 3 }, { platform: 'Google SecOps', enabled: 6, disabled: 2 }] },
    { campaignName: 'QakBot Resurgence', ttp: 'T1547.001 - Boot or Logon Autostart', vendorFeed: 'SOCRadar', detections: [{ platform: 'Crowdstrike', enabled: 7, disabled: 1 }, { platform: 'Azure Defender', enabled: 4, disabled: 1 }] },
    { campaignName: 'Lazarus Crossover', ttp: 'T1204.002 - Malicious File', vendorFeed: 'Kaspersky', detections: [{ platform: 'Crowdstrike', enabled: 9, disabled: 2 }, { platform: 'Google SecOps', enabled: 4, disabled: 3 }] },
    { campaignName: 'TA505 Dridex Drop', ttp: 'T1105 - Ingress Tool Transfer', vendorFeed: 'Recorded Future', detections: [{ platform: 'Crowdstrike', enabled: 10, disabled: 1 }, { platform: 'Google SecOps', enabled: 7, disabled: 1 }] },
    { campaignName: 'FIN7 Carbanak Tools', ttp: 'T1027 - Obfuscated Files', vendorFeed: 'BitSight', detections: [{ platform: 'Crowdstrike', enabled: 11, disabled: 2 }, { platform: 'Google SecOps', enabled: 5, disabled: 2 }] },
    { campaignName: 'APT28 Credential Harvest', ttp: 'T1003 - OS Credential Dumping', vendorFeed: 'TrendMicro', detections: [{ platform: 'Crowdstrike', enabled: 8, disabled: 0 }, { platform: 'Azure Defender', enabled: 5, disabled: 1 }] },
    { campaignName: 'Euro Grift', ttp: 'T1110 - Brute Force', vendorFeed: 'SOCRadar', detections: [{ platform: 'Google SecOps', enabled: 3, disabled: 2 }, { platform: 'Azure Defender', enabled: 6, disabled: 1 }] },
    { campaignName: 'Digital Drachma Heist', ttp: 'T1213 - Data from Information Repositories', vendorFeed: 'Google TAG', detections: [{ platform: 'Google SecOps', enabled: 3, disabled: 3 }, { platform: 'Azure Defender', enabled: 2, disabled: 4 }] },
  ],
  targetSystems: [
    { systemName: 'WIN-DC-01', os: 'Windows Server 2019', vulnerability: 'CVE-2023-36025', cvss: 8.8, patchAvailable: true, vendor: 'Windows' },
    { systemName: 'PA-FW-EDGE', os: 'PAN-OS 10.1', vulnerability: 'CVE-2023-38802', cvss: 9.1, patchAvailable: true, vendor: 'Palo Alto' },
    { systemName: 'cs-sensor-101', os: 'Agent v6.5', vulnerability: 'N/A', cvss: 0.0, patchAvailable: false, vendor: 'CrowdStrike' },
    { systemName: 'AWS RDS Instance', os: 'PostgreSQL 13', vulnerability: 'CVE-2023-2455', cvss: 7.5, patchAvailable: true, vendor: 'AWS' },
    { systemName: 'IBM MQ Server', os: 'MQ v9.2', vulnerability: 'CVE-2023-30429', cvss: 8.1, patchAvailable: true, vendor: 'IBM' },
    { systemName: 'ECOM-WEB-SERVER-01', os: 'Apache 2.4.52', vulnerability: 'CVE-2023-25690', cvss: 9.8, patchAvailable: true, vendor: 'Apache' },
    { systemName: 'AZ-VM-CALLCENTER-DB-01', os: 'Windows Server 2022', vulnerability: 'CVE-2023-28252', cvss: 8.8, patchAvailable: true, vendor: 'Windows' },
    { systemName: 'GCP-VM-ECOM-PROD-01', os: 'Ubuntu 20.04', vulnerability: 'CVE-2023-1326', cvss: 7.8, patchAvailable: true, vendor: 'Canonical' },
    { systemName: 'Mobile API Gateway', os: 'NGINX 1.21', vulnerability: 'CVE-2022-4844', cvss: 6.5, patchAvailable: true, vendor: 'F5' },
    { systemName: 'ONPREM-DB-CUSTOMER-DATA', os: 'Oracle DB 19c', vulnerability: 'CVE-2023-21930', cvss: 9.8, patchAvailable: true, vendor: 'Oracle' },
    { systemName: 'corp-vpn-gateway', os: 'Cisco IOS XE', vulnerability: 'CVE-2023-20198', cvss: 10.0, patchAvailable: true, vendor: 'Cisco' },
    { systemName: 'dev-k8s-cluster', os: 'Kubernetes 1.25', vulnerability: 'CVE-2023-2727', cvss: 8.8, patchAvailable: true, vendor: 'CNCF' },
    { systemName: 'CALLCENTER-VOIP-GW', os: 'Custom Appliance Linux', vulnerability: 'CVE-2023-4863', cvss: 8.8, patchAvailable: true, vendor: 'Various' },
    { systemName: 'ECOM-PAYMENT-API', os: 'Java 11 / Spring Boot', vulnerability: 'CVE-2023-20863', cvss: 9.8, patchAvailable: true, vendor: 'VMware' },
    { systemName: 'CORP-WS-FINANCE-01', os: 'Windows 11', vulnerability: 'CVE-2023-36884', cvss: 8.8, patchAvailable: true, vendor: 'Windows' },
  ],
  attackedCompanies: [
      { name: 'Global Bank Corp', source: 'Hackernews' },
      { name: 'EuroFinance Group', source: 'Google TAG' },
      { name: 'SecureBank Spain', source: 'Microsoft MSTIC' },
      { name: 'Digital Payments Inc.', source: 'Kaspersky' },
      { name: 'Capital Trust Bank', source: 'Security by Default' },
      { name: 'Atlantic Financial', source: 'Palo Alto Unit 42' },
      { name: 'Mediterranean Investment Co.', source: 'Recorded Future' },
      { name: 'Iberian Credit Union', source: 'SOCRadar' },
      { name: 'First National Bank of Madrid', source: 'Hackernews' },
      { name: 'Euro-American Exchange', source: 'TrendMicro' },
  ],
  proactiveThreatHunts: [
    {
      campaign: 'FIN7 PowerShell Activity',
      iocs: [
        { type: 'SHA-256', value: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', ttpId: 'T1059.001' },
        { type: 'Malicious IP', value: '198.51.100.10', ttpId: 'T1071.001' }
      ],
      ioas: [
          { type: 'Anomalous Login Pattern', description: 'Logins from new geolocations for service accounts.', ttpId: 'T1078' }
      ]
    },
    {
      campaign: 'Lazarus Cloud Account Takeover',
      iocs: [ { type: 'Domain', value: 'update-gcp-secure.com', ttpId: 'T1566' }],
      ioas: [ { type: 'Suspicious IAM Role Assignment', description: 'Previously unused permissions assigned to a user.', ttpId: 'T1078.004' }]
    },
    { campaign: 'APT28 Phishing IOC Sweep', iocs: [{type: 'URL', value: 'http://login-microsoft-auth.net/owa', ttpId: 'T1566'}, {type: 'Spoofed Sender Address', value: 'security@financialcorp.es', ttpId: 'T1566.001'}], ioas: [{type: 'Anomalous Email Forwarding Rule', description: 'New rule created to forward emails to external address.', ttpId: 'T1114.003'}] },
    { campaign: 'Carbanak DB Access', iocs: [], ioas: [{type: 'Anomalous DB Query', description: 'High volume of SELECT statements from non-application server.', ttpId: 'T1213'}, { type: 'Suspicious Registry Key Change', description: 'New entry added to Run keys for persistence.', ttpId: 'T1547.001' }] },
    { campaign: 'TA505 Credential Stuffing', iocs: [], ioas: [{type: 'High Volume of Failed Logins', description: 'Over 100 failed logins for a single account in 5 minutes.', ttpId: 'T1110.003'}] },
    { campaign: 'Wizard Spider Ransomware Prep', iocs: [{type: 'MD5', value: '1d2a9e98b0a31a6f0ff9a8f2244252a1', ttpId: 'T1204.002'}], ioas: [{type: 'Disabling Security Tools', description: 'CrowdStrike sensor service stopped or tampered with.', ttpId: 'T1562.001'}] },
    { campaign: 'Evil Corp Lateral Movement', iocs: [], ioas: [{type: 'Anomalous RDP Session', description: 'RDP from a workstation to a domain controller.', ttpId: 'T1021.001'}] },
    { campaign: 'QakBot Persistence Check', iocs: [], ioas: [{type: 'Suspicious Registry Key Change', description: 'Modification to HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', ttpId: 'T1547.001'}] },
    { campaign: 'TrickBot C2 Communication', iocs: [{type: 'IP', value: '203.0.113.55', ttpId: 'T1071.001'}], ioas: [{type: 'Unusual DNS Queries', description: 'High volume of DNS queries to a specific .xyz domain.', ttpId: 'T1071.004'}] },
    { campaign: 'Gozi Spearphishing IOCs', iocs: [{type: 'Sender Address', value: 'hr-support@financialcorp-es.com', ttpId: 'T1566.001'}], ioas: [{type: 'Sudden Flood of Spam or Phishing Emails', description: 'Spike in emails with "Invoice Due" subject.', ttpId: 'T1566'}] },
  ],
  proactiveHuntMetrics: {
      iocs: 250,
      ioas: 75,
      campaignsInProgress: 4,
      campaignsCompleted: 18
  },
  compromisedAssets: [
      { assetName: 'AZ-VM-FIN-03', status: 'Contained', actionGuide: 'Isolate VM, collect memory dump, re-image from gold master.' },
      { assetName: 'GCP-STORAGE-ACCT-DATA', status: 'Remediating', actionGuide: 'Rotate all access keys, audit access logs for exfiltration.' },
      { assetName: 'CORP-WS-FINANCE-01', status: 'Contained', actionGuide: 'Disconnect from network, run full EDR scan, force password reset.' },
      { assetName: 'ECOM-WEB-SERVER-01', status: 'Investigation', actionGuide: 'Review web logs for IOCs, analyze running processes, do not reboot.' },
      { assetName: 'WIN-DC-01', status: 'Contained', actionGuide: 'Confirm no persistence, check for new accounts, monitor replication.' },
      { assetName: 'jane.smith@financialcorp.es', status: 'Remediating', actionGuide: 'Reset password, revoke all active sessions, scan devices.' },
      { assetName: 'CALLCENTER-CRM-APP', status: 'Investigation', actionGuide: 'Audit application logs for unauthorized data access.' },
      { assetName: 'PA-FW-EDGE', status: 'Remediating', actionGuide: 'Apply vendor patch immediately, review outbound traffic logs.' },
      { assetName: 'Mobile API Gateway', status: 'Contained', actionGuide: 'Block suspicious source IPs, review API usage patterns.' },
      { assetName: 'ONPREM-DB-CUSTOMER-DATA', status: 'Investigation', actionGuide: 'Enable enhanced DB auditing, review access from unusual sources.' },
  ],
  advancedHuntsBudget: 75000,
  ctiServiceBudget: 65000,
  advancedHunts: {
      inProgress: 6,
      cost: 22000
  },
  deliverables: {
      stolenCredentials: generateCredentials(25),
      maliciousDomains: generateDomains(35),
      detectedMalware: generateMalware(125),
  },
  budgetRiskTrend: [
      { month: 'Jan', budget: 10000, riskReduction: 50000, potentialLoss: 800000 },
      { month: 'Feb', budget: 12000, riskReduction: 75000, potentialLoss: 725000 },
      { month: 'Mar', budget: 11000, riskReduction: 65000, potentialLoss: 660000 },
      { month: 'Apr', budget: 15000, riskReduction: 120000, potentialLoss: 540000 },
      { month: 'May', budget: 14000, riskReduction: 110000, potentialLoss: 430000 },
      { month: 'Jun', budget: 15000, riskReduction: 150000, potentialLoss: 280000 },
  ],
  financialsByServiceLineTrend,
  serviceLinePotentialLossTrend,
  aiNegativeImpactScenarios,
};