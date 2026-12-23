import { SocMetric, TTPMapping, UncoveredTTP, DataVolume, CostBreakdown, NewLogSource, RuleToAction, Playbook, AlertsBySource, HighImpactIncidents, TrendPoint, MitreTacticCoverage, SlaMttrPerformance, AvailableAutomation, NewUseCase, ServiceLineConsumption, MonthlyCostBreakdownPoint, MitreTacticSpiralData, AiSocLogSourceOptimization, AnalystPerformance, ResourceOptimizationTrendPoint } from '../types';

const coveredTtps: TTPMapping[] = [
    { ttpId: 'T1059.001', ttp: 'PowerShell', rules: 15, useCases: 5, playbooks: 3 },
    { ttpId: 'T1548.002', ttp: 'Bypass UAC', rules: 8, useCases: 3, playbooks: 2 },
    { ttpId: 'T1078', ttp: 'Valid Accounts', rules: 22, useCases: 8, playbooks: 5 },
    { ttpId: 'T1566', ttp: 'Phishing', rules: 18, useCases: 6, playbooks: 4 },
    { ttpId: 'T1003', ttp: 'OS Credential Dumping', rules: 12, useCases: 4, playbooks: 3 },
    { ttpId: 'T1190', ttp: 'Exploit Public-Facing Application', rules: 25, useCases: 10, playbooks: 7 },
    { ttpId: 'T1053.005', ttp: 'Scheduled Task/Job', rules: 9, useCases: 3, playbooks: 2 },
    { ttpId: 'T1027', ttp: 'Obfuscated Files or Information', rules: 14, useCases: 5, playbooks: 3 },
    { ttpId: 'T1574.001', ttp: 'DLL Search Order Hijacking', rules: 7, useCases: 2, playbooks: 1 },
    { ttpId: 'T1047', ttp: 'Windows Management Instrumentation', rules: 11, useCases: 4, playbooks: 2 },
    { ttpId: 'T1218.007', ttp: 'Msiexec', rules: 6, useCases: 2, playbooks: 1 },
    { ttpId: 'T1555', ttp: 'Credentials from Password Stores', rules: 10, useCases: 3, playbooks: 2 },
    { ttpId: 'T1071.001', ttp: 'Web Protocols', rules: 20, useCases: 7, playbooks: 4 },
    { ttpId: 'T1547.001', ttp: 'Registry Run Keys / Startup Folder', rules: 8, useCases: 3, playbooks: 2 },
    { ttpId: 'T1486', ttp: 'Data Encrypted for Impact', rules: 15, useCases: 5, playbooks: 4 },
    { ttpId: 'T1078.004', ttp: 'Cloud Accounts', rules: 13, useCases: 4, playbooks: 3 },
    { ttpId: 'T1562.001', ttp: 'Disable or Modify Tools', rules: 9, useCases: 3, playbooks: 2 },
    { ttpId: 'T1112', ttp: 'Modify Registry', rules: 7, useCases: 2, playbooks: 1 },
    { ttpId: 'T1036.005', ttp: 'Match Legitimate Name or Location', rules: 12, useCases: 4, playbooks: 2 },
    { ttpId: 'T1021.001', ttp: 'Remote Desktop Protocol', rules: 10, useCases: 3, playbooks: 2 },
    { ttpId: 'T1136', ttp: 'Create Account', rules: 9, useCases: 4, playbooks: 2 },
    { ttpId: 'T1490', ttp: 'Inhibit System Recovery', rules: 6, useCases: 2, playbooks: 1 },
    { ttpId: 'T1070', ttp: 'Indicator Removal on Host', rules: 11, useCases: 4, playbooks: 3 },
    { ttpId: 'T1056.001', ttp: 'Keylogging', rules: 8, useCases: 3, playbooks: 2 },
    { ttpId: 'T1012', ttp: 'Query Registry', rules: 10, useCases: 3, playbooks: 2 }
];

const uncoveredTtps: UncoveredTTP[] = [
    { ttpId: 'T1134.001', ttp: 'Token Impersonation', inventoryRules: 5, playbooks: 2 },
    { ttpId: 'T1021.002', ttp: 'SMB/Windows Admin Shares', inventoryRules: 8, playbooks: 3 },
    { ttpId: 'T1046', ttp: 'Network Service Scanning', inventoryRules: 15, playbooks: 5 },
    { ttpId: 'T1558', ttp: 'Steal or Forge Kerberos Tickets', inventoryRules: 6, playbooks: 2 },
    { ttpId: 'T1110', ttp: 'Brute Force', inventoryRules: 10, playbooks: 4 },
    { ttpId: 'T1204.002', ttp: 'Malicious File', inventoryRules: 18, playbooks: 6 },
    { ttpId: 'T1570', ttp: 'Lateral Tool Transfer', inventoryRules: 7, playbooks: 2 },
    { ttpId: 'T1105', ttp: 'Ingress Tool Transfer', inventoryRules: 12, playbooks: 4 },
    { ttpId: 'T1040', ttp: 'Network Sniffing', inventoryRules: 4, playbooks: 1 },
    { ttpId: 'T1543.003', ttp: 'Windows Service', inventoryRules: 9, playbooks: 3 },
    { ttpId: 'T1550.003', ttp: 'Pass the Hash', inventoryRules: 7, playbooks: 2 },
    { ttpId: 'T1550.002', ttp: 'Pass the Ticket', inventoryRules: 7, playbooks: 2 },
    { ttpId: 'T1003.002', ttp: 'Security Account Manager', inventoryRules: 5, playbooks: 1 },
    { ttpId: 'T1003.003', ttp: 'NTDS', inventoryRules: 3, playbooks: 1 },
    { ttpId: 'T1055', ttp: 'Process Injection', inventoryRules: 11, playbooks: 4 },
    { ttpId: 'T1018', ttp: 'Remote System Discovery', inventoryRules: 14, playbooks: 5 },
    { ttpId: 'T1083', ttp: 'File and Directory Discovery', inventoryRules: 16, playbooks: 5 },
    { ttpId: 'T1087.002', ttp: 'Domain Account', inventoryRules: 13, playbooks: 4 },
    { ttpId: 'T1069.002', ttp: 'Domain Group', inventoryRules: 12, playbooks: 4 },
    { ttpId: 'T1482', ttp: 'Domain Trust Discovery', inventoryRules: 6, playbooks: 2 },
    { ttpId: 'T1569.002', ttp: 'Service Execution', inventoryRules: 8, playbooks: 3 },
    { ttpId: 'T1049', ttp: 'System Network Connections Discovery', inventoryRules: 15, playbooks: 5 },
    { ttpId: 'T1016', ttp: 'System Network Configuration Discovery', inventoryRules: 14, playbooks: 4 },
    { ttpId: 'T1203', ttp: 'Exploitation for Client Execution', inventoryRules: 10, playbooks: 3 },
    { ttpId: 'T1552', ttp: 'Unsecured Credentials', inventoryRules: 18, playbooks: 6 },
    { ttpId: 'T1189', ttp: 'Drive-by Compromise', inventoryRules: 9, playbooks: 3 },
    { ttpId: 'T1135', ttp: 'Network Share Discovery', inventoryRules: 8, playbooks: 2 },
    { ttpId: 'T1082', ttp: 'System Information Discovery', inventoryRules: 17, playbooks: 5 },
    { ttpId: 'T1557', ttp: 'Man-in-the-Middle', inventoryRules: 5, playbooks: 2 },
    { ttpId: 'T1098', ttp: 'Account Manipulation', inventoryRules: 10, playbooks: 4 },
    { ttpId: 'T1534', ttp: 'Internal Spearphishing', inventoryRules: 6, playbooks: 2 },
    { ttpId: 'T1567', ttp: 'Exfiltration Over Web Service', inventoryRules: 9, playbooks: 3 },
    { ttpId: 'T1041', ttp: 'Exfiltration Over C2 Channel', inventoryRules: 11, playbooks: 4 },
    { ttpId: 'T1048', ttp: 'Exfiltration Over Alternative Protocol', inventoryRules: 7, playbooks: 2 },
    { ttpId: 'T1546.008', ttp: 'Accessibility Features', inventoryRules: 4, playbooks: 1 },
    { ttpId: 'T1114', ttp: 'Email Collection', inventoryRules: 8, playbooks: 3 },
    { ttpId: 'T1560', ttp: 'Archive Collected Data', inventoryRules: 6, playbooks: 2 },
    { ttpId: 'T1074', ttp: 'Data Staged', inventoryRules: 9, playbooks: 3 },
    { ttpId: 'T1556', ttp: 'Modify Authentication Process', inventoryRules: 5, playbooks: 2 },
    { ttpId: 'T1090', ttp: 'Proxy', inventoryRules: 10, playbooks: 4 }
];

const rulesToDeploy: RuleToAction[] = uncoveredTtps.slice(0, 22).map(ttp => ({
    name: `Detect ${ttp.ttp} Activity`,
    ttp: ttp.ttp,
    ttpId: ttp.ttpId,
    playbookToDevelop: `PB-${ttp.ttpId}-${ttp.ttp.replace(/[\s/]/g, '_')}`
}));
rulesToDeploy[3].playbookToDevelop = 'PB-T1558-Kerberos-Response-v2'; // Add some variation

const newUseCases: NewUseCase[] = [
    { id: 1, source: 'Palo Alto FW', name: 'Suspicious Outbound Traffic by Category', complexity: 'Medium', effortHours: 24, cost: 24 * 150 },
    { id: 2, source: 'Palo Alto FW', name: 'Threat Prevention Log Analysis (C2)', complexity: 'High', effortHours: 40, cost: 40 * 150 },
    { id: 3, source: 'Azure Entra ID', name: 'Impossible Travel Detection', complexity: 'Medium', effortHours: 16, cost: 16 * 150 },
    { id: 4, source: 'Azure Entra ID', name: 'Anomalous Sign-in from Risky IP', complexity: 'Low', effortHours: 8, cost: 8 * 150 },
    { id: 5, source: 'Azure Entra ID', name: 'Privileged Role Assignment Monitoring', complexity: 'High', effortHours: 32, cost: 32 * 150 },
    { id: 6, source: 'AWS CloudTrail', name: 'Anomalous IAM User Activity', complexity: 'Medium', effortHours: 20, cost: 20 * 150 },
    { id: 7, source: 'AWS CloudTrail', name: 'Security Group or NACL Modification', complexity: 'Medium', effortHours: 24, cost: 24 * 150 },
    { id: 8, source: 'AWS CloudTrail', name: 'S3 Bucket Policy Changes', complexity: 'High', effortHours: 30, cost: 30 * 150 },
    { id: 9, source: 'AWS CloudWatch', name: 'High CPU Utilization Alarm for Critical EC2', complexity: 'Low', effortHours: 10, cost: 10 * 150 },
    { id: 10, source: 'AWS CloudWatch', name: 'VPC Flow Log Anomaly Detection', complexity: 'High', effortHours: 48, cost: 48 * 150 },
    { id: 11, source: 'Palo Alto FW', name: 'DNS Tunneling Detection', complexity: 'High', effortHours: 40, cost: 6000 },
    { id: 12, source: 'Azure Entra ID', name: 'Anomalous Token Usage (e.g., replay)', complexity: 'High', effortHours: 35, cost: 5250 },
    { id: 13, source: 'AWS CloudTrail', name: 'Cross-Account Access Anomaly', complexity: 'Medium', effortHours: 28, cost: 4200 },
    { id: 14, source: 'AWS CloudWatch', name: 'GuardDuty Finding Triage & Enrichment', complexity: 'Low', effortHours: 12, cost: 1800 },
];

const highImpactIncidents: HighImpactIncidents[] = [
    { id: 1, serviceLine: 'ecommerce', type: 'Ransomware', count: 2 },
    { id: 2, serviceLine: 'ecommerce', type: 'Data Exfiltration', count: 4 },
    { id: 3, serviceLine: 'call center', type: 'Business Email Compromise', count: 3 },
    { id: 4, serviceLine: 'call center', type: 'Denial of Service', count: 2 },
    { id: 5, serviceLine: 'mobile app', type: 'API Abuse', count: 1 },
    { id: 6, serviceLine: 'ecommerce', type: 'Credential Stuffing', count: 5 },
    { id: 7, serviceLine: 'call center', type: 'Insider Threat', count: 1 },
    { id: 8, serviceLine: 'mobile app', type: 'Malicious App Injection', count: 1 },
    { id: 9, serviceLine: 'ecommerce', type: 'Web Skimming (Magecart)', count: 3 },
    { id: 10, serviceLine: 'call center', type: 'VoIP Fraud', count: 2 },
    { id: 11, serviceLine: 'mobile app', type: 'Financial Fraud via App', count: 2 },
    { id: 12, serviceLine: 'ecommerce', type: 'Customer PII Leak', count: 1 },
    { id: 13, serviceLine: 'call center', type: 'Vishing Attack Success', count: 4 },
    { id: 14, serviceLine: 'ecommerce', type: 'Malicious Code on Web Server', count: 3 },
    { id: 15, serviceLine: 'call center', type: 'Unauthorized Access to Call Recordings', count: 1 },
];

const serviceLineConsumption: ServiceLineConsumption[] = [
    { month: 'Jan', ecommerceVolume: 500, ecommerceCost: 2000, callCenterVolume: 800, callCenterCost: 3200, mobileAppVolume: 1200, mobileAppCost: 4800 },
    { month: 'Feb', ecommerceVolume: 550, ecommerceCost: 2200, callCenterVolume: 820, callCenterCost: 3280, mobileAppVolume: 1300, mobileAppCost: 5200 },
    { month: 'Mar', ecommerceVolume: 600, ecommerceCost: 2400, callCenterVolume: 850, callCenterCost: 3400, mobileAppVolume: 1400, mobileAppCost: 5600 },
    { month: 'Apr', ecommerceVolume: 620, ecommerceCost: 2480, callCenterVolume: 900, callCenterCost: 3600, mobileAppVolume: 1450, mobileAppCost: 5800 },
    { month: 'May', ecommerceVolume: 650, ecommerceCost: 2600, callCenterVolume: 950, callCenterCost: 3800, mobileAppVolume: 1550, mobileAppCost: 6200 },
    { month: 'Jun', ecommerceVolume: 700, ecommerceCost: 2800, callCenterVolume: 1000, callCenterCost: 4000, mobileAppVolume: 1600, mobileAppCost: 6400 },
];

const alertsBySource: AlertsBySource[] = [
    { source: 'CrowdStrike', critical: 5, high: 25, medium: 150, low: 800 },
    { source: 'Cloudflare', critical: 2, high: 10, medium: 80, low: 400 },
    { source: 'AWS', critical: 8, high: 40, medium: 200, low: 1200 },
    { source: 'Office 365', critical: 3, high: 15, medium: 120, low: 600 },
    { source: 'Zscaler', critical: 4, high: 18, medium: 110, low: 550 },
    { source: 'Okta', critical: 6, high: 22, medium: 90, low: 300 },
    { source: 'Palo Alto FW', critical: 7, high: 30, medium: 180, low: 900 },
    { source: 'Azure Entra ID', critical: 4, high: 19, medium: 130, low: 750 },
    { source: 'Google Workspace', critical: 1, high: 8, medium: 60, low: 350 },
    { source: 'GitHub', critical: 0, high: 5, medium: 25, low: 150 },
    { source: 'Cisco Umbrella', critical: 2, high: 12, medium: 70, low: 450 },
    { source: 'SentinelOne', critical: 6, high: 28, medium: 160, low: 850 },
];

const costBreakdownData: CostBreakdown[] = [
    { source: 'CrowdStrike', ingestion: 3000, storage: 500, retention: 200, total: 3700 },
    { source: 'Cloudflare', ingestion: 1700, storage: 300, retention: 100, total: 2100 },
    { source: 'AWS', ingestion: 4400, storage: 800, retention: 350, total: 5550 },
    { source: 'Office 365', ingestion: 2400, storage: 400, retention: 150, total: 2950 },
    { source: 'Zscaler', ingestion: 1900, storage: 320, retention: 120, total: 2340 },
    { source: 'Okta', ingestion: 800, storage: 150, retention: 50, total: 1000 },
];

const costBreakdownTrend: MonthlyCostBreakdownPoint[] = [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, i) => {
    const monthData: MonthlyCostBreakdownPoint = { month };
    let total = 0;
    costBreakdownData.forEach(sourceData => {
        // Fluctuate cost over time, making it slightly increase
        const fluctuation = 1 + (Math.random() - 0.4) * 0.1 * (i + 1); 
        const cost = Math.round(sourceData.total * fluctuation);
        monthData[sourceData.source] = cost;
        total += cost;
    });
    monthData['Total'] = total;
    return monthData;
});

const budgetTrend: TrendPoint[] = [
    { month: 'Jan', current: 11000, projected: 11000, useCaseCostPaloAlto: 0, useCaseCostAzure: 0, useCaseCostAwsCT: 0, useCaseCostAwsCW: 0 },
    { month: 'Feb', current: 11500, projected: 11500, useCaseCostPaloAlto: 0, useCaseCostAzure: 0, useCaseCostAwsCT: 0, useCaseCostAwsCW: 0 },
    { month: 'Mar', current: 11800, projected: 11800, useCaseCostPaloAlto: 0, useCaseCostAzure: 0, useCaseCostAwsCT: 0, useCaseCostAwsCW: 0 },
    { month: 'Apr', current: 12500, projected: 12500, useCaseCostPaloAlto: 0, useCaseCostAzure: 0, useCaseCostAwsCT: 0, useCaseCostAwsCW: 0 },
    { month: 'May', current: 12800, projected: 12800, useCaseCostPaloAlto: 0, useCaseCostAzure: 0, useCaseCostAwsCT: 0, useCaseCostAwsCW: 0 },
    { month: 'Jun', current: 14790, projected: 14790, useCaseCostPaloAlto: 0, useCaseCostAzure: 0, useCaseCostAwsCT: 0, useCaseCostAwsCW: 0 },
    { month: 'Jul', current: 14790, projected: 20540, useCaseCostPaloAlto: 3600, useCaseCostAzure: 3600, useCaseCostAwsCT: 3000, useCaseCostAwsCW: 1500 },
    { month: 'Aug', current: 14790, projected: 20540, useCaseCostPaloAlto: 15600, useCaseCostAzure: 13650, useCaseCostAwsCT: 15300, useCaseCostAwsCW: 10500 },
];

const ttpCoverageSpiralData: MitreTacticSpiralData[] = [
    { tactic: 'Initial Access', uncovered: 2, newlyCovered: 2 },
    { tactic: 'Execution', uncovered: 3, newlyCovered: 1 },
    { tactic: 'Persistence', uncovered: 4, newlyCovered: 3 },
    { tactic: 'Privilege Escalation', uncovered: 5, newlyCovered: 3 },
    { tactic: 'Defense Evasion', uncovered: 6, newlyCovered: 2 },
    { tactic: 'Credential Access', uncovered: 5, newlyCovered: 4 },
    { tactic: 'Discovery', uncovered: 8, newlyCovered: 4 },
    { tactic: 'Lateral Movement', uncovered: 7, newlyCovered: 5 },
    { tactic: 'Collection', uncovered: 3, newlyCovered: 1 },
    { tactic: 'Command & Control', uncovered: 4, newlyCovered: 3 },
    { tactic: 'Exfiltration', uncovered: 5, newlyCovered: 2 },
    { tactic: 'Impact', uncovered: 2, newlyCovered: 2 },
];

export const aiSocOptimizationAnalysis: {
  agentName: string;
  agentDescription: string;
  optimizations: AiSocLogSourceOptimization[];
} = {
  agentName: "Gemini-Powered SOC Automation Agent",
  agentDescription: "This AI agent integrates with Google SecOps to automate Tier 1 triage for new log sources. It leverages Gemini to analyze alerts, enrich them with Mandiant threat intelligence, generate relevant detection use cases, and draft SOAR playbooks. This drastically reduces the manual effort required, allowing for a significant reduction in the associated SOC service budget.",
  optimizations: [
    { id: 1, logSource: 'Palo Alto FW', traditionalSocCost: 3000, aiReductionPercent: 75, optimizedSocCost: 750, justification: 'Automated triage of firewall alerts and correlation with web proxy logs reduces manual investigation time.' },
    { id: 2, logSource: 'Azure Entra ID', traditionalSocCost: 4500, aiReductionPercent: 80, optimizedSocCost: 900, justification: 'AI-powered analysis of sign-in logs, impossible travel, and risky user detections with automated playbook generation.' },
    { id: 3, logSource: 'AWS CloudTrail', traditionalSocCost: 4000, aiReductionPercent: 70, optimizedSocCost: 1200, justification: 'Automatic detection of anomalous API usage and generation of use cases for suspicious IAM activity.' },
    { id: 4, logSource: 'AWS CloudWatch', traditionalSocCost: 2500, aiReductionPercent: 65, optimizedSocCost: 875, justification: 'AI summarizes complex performance and security alerts, distinguishing operational noise from real threats.' },
  ]
};

const analystPerformance: AnalystPerformance[] = [
  { id: 'a01', name: 'Alex Johnson', team: 'Tier 1', casesHandled: 152, detectionAccuracy: 98.5, avgResolutionTime: 45 },
  { id: 'a02', name: 'Brenda Smith', team: 'Tier 2', casesHandled: 85, detectionAccuracy: 99.2, avgResolutionTime: 120 },
  { id: 'a03', name: 'Carlos Gomez', team: 'Tier 1', casesHandled: 148, detectionAccuracy: 97.0, avgResolutionTime: 52 },
  { id: 'a04', name: 'Diana Chen', team: 'Threat Hunting', casesHandled: 35, detectionAccuracy: 99.8, avgResolutionTime: 480 },
  { id: 'a05', name: 'Ethan Williams', team: 'Tier 1', casesHandled: 160, detectionAccuracy: 99.0, avgResolutionTime: 42 },
  { id: 'a06', name: 'Fiona Clark', team: 'Tier 2', casesHandled: 92, detectionAccuracy: 98.8, avgResolutionTime: 110 },
  { id: 'a07', name: 'George Rodriguez', team: 'Tier 1', casesHandled: 135, detectionAccuracy: 96.5, avgResolutionTime: 58 },
  { id: 'a08', name: 'Hannah Lee', team: 'Threat Hunting', casesHandled: 41, detectionAccuracy: 99.5, avgResolutionTime: 450 },
  { id: 'a09', name: 'Ivan Petrov', team: 'Tier 1', casesHandled: 155, detectionAccuracy: 98.2, avgResolutionTime: 48 },
  { id: 'a10', name: 'Jasmine Kaur', team: 'Tier 2', casesHandled: 88, detectionAccuracy: 99.1, avgResolutionTime: 115 },
  { id: 'a11', name: 'Ken Adams', team: 'Tier 1', casesHandled: 120, detectionAccuracy: 95.0, avgResolutionTime: 65 },
  { id: 'a12', name: 'Laura Martinez', team: 'Tier 1', casesHandled: 142, detectionAccuracy: 97.8, avgResolutionTime: 50 },
  { id: 'a13', name: 'Mike Brown', team: 'Tier 2', casesHandled: 79, detectionAccuracy: 98.0, avgResolutionTime: 130 },
  { id: 'a14', name: 'Nina Patel', team: 'Tier 1', casesHandled: 133, detectionAccuracy: 97.2, avgResolutionTime: 55 },
  { id: 'a15', name: 'Oscar White', team: 'Threat Hunting', casesHandled: 30, detectionAccuracy: 99.0, avgResolutionTime: 500 },
];

const resourceOptimizationTrend: ResourceOptimizationTrendPoint[] = [
  { month: 'Jan', automatedCases: 450, agentCases: 1650 },
  { month: 'Feb', automatedCases: 500, agentCases: 1680 },
  { month: 'Mar', automatedCases: 580, agentCases: 1700 },
  { month: 'Apr', automatedCases: 650, agentCases: 1720 },
  { month: 'May', automatedCases: 720, agentCases: 1690 },
  { month: 'Jun', automatedCases: 800, agentCases: 1595 },
];


export const socData: {
  metrics: SocMetric[];
  coveredTtps: TTPMapping[];
  uncoveredTtps: UncoveredTTP[];
  actionPlan: {
    rulesToDeploy: RuleToAction[];
    availableAutomations: AvailableAutomation[];
    newLogSources: string[];
    newUseCases: NewUseCase[];
  };
  dataVolumes: DataVolume[];
  costBreakdownTrend: MonthlyCostBreakdownPoint[];
  newLogSources: NewLogSource[];
  alertsBySource: AlertsBySource[];
  highImpactIncidents: HighImpactIncidents[];
  incidentTrend: TrendPoint[];
  budgetTrend: TrendPoint[];
  mitreCoverage: MitreTacticCoverage[];
  slaMttrPerformance: SlaMttrPerformance[];
  annualBudget: number;
  serviceLineConsumption: ServiceLineConsumption[];
  ttpCoverageSpiralData: MitreTacticSpiralData[];
  analystPerformance: AnalystPerformance[];
  resourceOptimizationTrend: ResourceOptimizationTrendPoint[];
  resourceOptimizationSummary: {
    averageCasesPerAnalyst: number;
    automationPercentage: number;
  };
} = {
  annualBudget: 90000,
  metrics: [
    { name: 'MTTA', value: '8 min', description: 'Mean Time to Acknowledge' },
    { name: 'MTTIR', value: '15 min', description: 'Mean Time to Initial Response' },
    { name: 'MTTN', value: '30 min', description: 'Mean Time to Notify' },
    { name: 'MTTR', value: '45 min', description: 'Mean Time to Respond' },
    { name: 'Incidents Contained', value: '24', description: 'Total incidents detected and contained this month' },
  ],
  mitreCoverage: [
    { tactic: 'Initial Access', percentage: 80, coveredTtps: 8, totalTtps: 10 },
    { tactic: 'Execution', percentage: 90, coveredTtps: 9, totalTtps: 10 },
    { tactic: 'Persistence', percentage: 60, coveredTtps: 6, totalTtps: 10 },
    { tactic: 'Privilege Escalation', percentage: 75, coveredTtps: 9, totalTtps: 12 },
    { tactic: 'Defense Evasion', percentage: 40, coveredTtps: 4, totalTtps: 10 },
    { tactic: 'Credential Access', percentage: 85, coveredTtps: 17, totalTtps: 20 },
    { tactic: 'Discovery', percentage: 50, coveredTtps: 5, totalTtps: 10 },
    { tactic: 'Lateral Movement', percentage: 65, coveredTtps: 13, totalTtps: 20 },
  ],
  slaMttrPerformance: [
    { severity: 'Critical', responseTime: 'Up to 30 minutes', resolutionTarget: '100%', lastMonthPerformance: '100%', currentMonthPerformance: '100%' },
    { severity: 'High', responseTime: 'Up to 1 hour', resolutionTarget: '99%', lastMonthPerformance: '99.2%', currentMonthPerformance: '99.4%' },
    { severity: 'Medium', responseTime: 'Up to 2 hours', resolutionTarget: '97%', lastMonthPerformance: '97.5%', currentMonthPerformance: '98.0%' },
    { severity: 'Low', responseTime: 'Up to 2 hours', resolutionTarget: '95%', lastMonthPerformance: '96.8%', currentMonthPerformance: '97.3%' },
  ],
  coveredTtps: coveredTtps,
  uncoveredTtps: uncoveredTtps,
  actionPlan: {
    rulesToDeploy: rulesToDeploy,
    availableAutomations: [
        {
            source: 'Palo Alto FW',
            rules: [
                {name: 'PA-Rule-Block-C2'}, {name: 'PA-Rule-Geo-Block'}, {name: 'PA-Rule-Threat-Intel-Feed'},
                {name: 'PA-Rule-Block-Known-Bad-IPs'}, {name: 'PA-Rule-Detect-Anomalous-Protocols'}
            ],
            playbooks: [
                {name: 'PB-PaloAlto-Block-IP'}, {name: 'PB-PaloAlto-Enrich-URL'}, {name: 'PB-PaloAlto-Isolate-Endpoint-via-EDR'}
            ]
        },
        {
            source: 'Azure Entra ID',
            rules: [
                {name: 'Azure-Impossible-Travel'}, {name: 'Azure-Risky-Sign-in'}, {name: 'Azure-Priv-Role-Assign'},
                {name: 'Azure-Leaked-Creds'}, {name: 'Azure-Guest-User-Anomalies'}, {name: 'Azure-High-Risk-User-Sign-in'}
            ],
            playbooks: [
                {name: 'PB-Azure-Disable-User'}, {name: 'PB-Azure-Require-MFA'}, {name: 'PB-Azure-Revoke-Sessions'}, {name: 'PB-Azure-Force-Password-Reset'}
            ]
        },
        {
            source: 'AWS CloudTrail',
            rules: [
                {name: 'AWS-CT-Anomalous-IAM'}, {name: 'AWS-CT-SG-Change'}, {name: 'AWS-CT-S3-Public'},
                {name: 'AWS-CT-Root-Usage'}, {name: 'AWS-CT-VPC-Flow-Log-Disabled'}, {name: 'AWS-CT-CloudTrail-Disabled'}
            ],
            playbooks: [
                {name: 'PB-AWS-Isolate-EC2'}, {name: 'PB-AWS-Revert-SG'}, {name: 'PB-AWS-Lockdown-S3'}, {name: 'PB-AWS-Enable-Logging'}
            ]
        },
        {
            source: 'AWS CloudWatch',
            rules: [
                {name: 'AWS-CW-CPU-Spike'}, {name: 'AWS-CW-Network-Anomaly'}, {name: 'AWS-CW-GuardDuty-Finding'},
                {name: 'AWS-CW-IAM-Policy-Change'}, {name: 'AWS-CW-Console-Login-Without-MFA'}
            ],
            playbooks: [
                {name: 'PB-AWS-CW-Alert-Enrichment'}, {name: 'PB-AWS-Snapshot-EC2'}
            ]
        }
    ],
    newLogSources: ['Palo Alto FW', 'Azure Entra ID', 'AWS CloudTrail', 'AWS CloudWatch'],
    newUseCases: newUseCases,
  },
  dataVolumes: [
    { source: 'CrowdStrike', volume: 1500 },
    { source: 'Cloudflare', volume: 850 },
    { source: 'AWS', volume: 2200 },
    { source: 'Office 365', volume: 1200 },
    { source: 'Zscaler', volume: 950 },
    { source: 'Okta', volume: 400 },
  ],
  costBreakdownTrend,
  newLogSources: [
    { source: 'Palo Alto FW', events: '~5M/day', projectedGB: 25, projectedCost: 1250 },
    { source: 'Azure Entra ID', events: '~10M/day', projectedGB: 15, projectedCost: 750 },
    { source: 'AWS CloudTrail', events: '~8M/day', projectedGB: 40, projectedCost: 2000 },
    { source: 'AWS CloudWatch', events: '~12M/day', projectedGB: 35, projectedCost: 1750 },
  ],
  alertsBySource: alertsBySource,
  highImpactIncidents: highImpactIncidents,
  incidentTrend: [
      { month: 'Jan', value: 10 },
      { month: 'Feb', value: 12 },
      { month: 'Mar', value: 8 },
      { month: 'Apr', value: 15 },
      { month: 'May', value: 11 },
      { month: 'Jun', value: 24 },
  ],
  budgetTrend: budgetTrend,
  serviceLineConsumption: serviceLineConsumption,
  ttpCoverageSpiralData: ttpCoverageSpiralData,
  analystPerformance: analystPerformance,
  resourceOptimizationTrend: resourceOptimizationTrend,
  resourceOptimizationSummary: {
    averageCasesPerAnalyst: Math.round(analystPerformance.reduce((sum, a) => sum + a.casesHandled, 0) / analystPerformance.length),
    // Using last month's data for current percentage
    automationPercentage: Math.round((resourceOptimizationTrend[resourceOptimizationTrend.length-1].automatedCases / (resourceOptimizationTrend[resourceOptimizationTrend.length-1].automatedCases + resourceOptimizationTrend[resourceOptimizationTrend.length-1].agentCases)) * 100)
  },
};