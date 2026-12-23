import { BiaProcess, RtoSummary, AlertData, ServiceLineFinancials, SlaPerformanceMetric, IncidentSeverityCount, SlaTargets, ImprovementCase } from '../types';
import { threatIntelligenceData } from './threatIntelligenceData';
import { socData } from './socData';

export const biaProcessData: BiaProcess[] = [
  { id: 1, process: 'Online Sales Processing', owner: 'Head of Digital Commerce', application: 'E-commerce Platform (GCP)', financialImpact: 33000, rto: '2 hours', rpo: '15 minutes', dependencies: 'Google GCP (Web/App Servers), SAP S/4HANA, Salesforce, Payment Gateway, Qualys', notes: 'Core revenue stream; direct impact on monthly income.' },
  { id: 2, process: 'Customer Transactions (Mobile App)', owner: 'Head of Mobile Operations', application: 'Mobile Application (Azure)', financialImpact: 55000, rto: '1 hour', rpo: '10 minutes', dependencies: 'Azure, Microsoft Dynamics 365, Salesforce, Bitglass CASB, DLP', notes: 'Main channel for customer engagement; highest transaction volume.' },
  { id: 3, process: 'Customer Support & Operations', owner: 'Head of Customer Service', application: 'Call Center Platform (AWS)', financialImpact: 27000, rto: '4 hours', rpo: '30 minutes', dependencies: 'AWS VMs, Microsoft Dynamics 365, Google Workspace, VMware Workspace ONE', notes: 'Supports clients in three countries; key for service continuity.' },
  { id: 4, process: 'Financial Reconciliation', owner: 'CFO / Finance', application: 'SAP S/4HANA Cloud', financialImpact: 12000, rto: '6 hours', rpo: '1 hour', dependencies: 'SAP, Azure, DLP', notes: 'Affects compliance reporting and customer trust.' },
  { id: 5, process: 'Customer Relationship Management', owner: 'Sales Director', application: 'Salesforce CRM', financialImpact: 9000, rto: '8 hours', rpo: '1 hour', dependencies: 'Salesforce, Google Workspace, Qualys', notes: 'Impacts sales tracking and after-sales support.' },
  { id: 6, process: 'Identity and Access Management', owner: 'CISO', application: 'Azure AD + Bitglass CASB', financialImpact: 5000, rto: '1 hour', rpo: '5 minutes', dependencies: 'Azure, CASB, DLP', notes: 'Security-critical; prevents unauthorized access and compliance breaches.' },
];

export const rtoSummaryData: RtoSummary[] = [
  { service: 'E-commerce', platform: 'Google Cloud (GCP)', rto: '2 hours', rpo: '15 minutes', monthlyValue: '$1M/month', criticality: 'High' },
  { service: 'Mobile Application', platform: 'Azure', rto: '1 hour', rpo: '10 minutes', monthlyValue: '$4M/month', criticality: 'Critical' },
  { service: 'Call Center', platform: 'AWS', rto: '4 hours', rpo: '30 minutes', monthlyValue: '$2M/month', criticality: 'High' },
];

// --- Service-Specific Data ---
interface WeeklyCaseTrendPoint {
  day: string;
  resolvedCases: number;
  avgMttr: number; // in hours
  potentialMttrWithAI: number; // in hours
}

// E-commerce Data
const alertsDataECommerce: AlertData[] = [
    { caseId: 'CASE-101', caseTitle: 'gcp_firewall_rule_modification', mttr: '1.5 hours', creationTime: '2024-07-20 09:15 UTC', status: 'Closed', closeReason: 'Remediated', rootCause: 'Malicious Actor', priority: 'Medium', owner: 'Tier1', tags: ['Cloud', 'GCP', 'Network', 'E-commerce'], ttps: [{id: 'T1562.007', name: 'Disable or Modify Cloud Firewall'}] },
    { caseId: 'CASE-102', caseTitle: 'gcp_iam_anomalous_grant', mttr: '3 hours', creationTime: '2024-07-19 18:00 UTC', status: 'Closed', closeReason: 'Remediated', rootCause: 'Malicious Actor', priority: 'High', owner: 'Tier2', tags: ['Cloud', 'GCP', 'IAM', 'E-commerce'], ttps: [{id: 'T1078.004', name: 'Cloud Accounts'}] },
    { caseId: 'CASE-103', caseTitle: 'phishing_kit_hosted_on_web_server', mttr: '30 min', creationTime: '2024-07-20 11:00 UTC', status: 'Closed', closeReason: 'Remediated', rootCause: 'Malicious Actor', priority: 'Critical', owner: 'Tier2', tags: ['Web', 'Phishing', 'E-commerce'], ttps: [{id: 'T1566', name: 'Phishing'}] },
];
const slaPerformanceDataECommerce: SlaPerformanceMetric[] = [
  { date: '2025-10-01', mttd: 15, mtta: 10, mttn: 8, mttr: 45, receivedCases: 120, fpRatio: '12%', reopenedCases: 3, casesGreaterThan7d: 5, importantCases: 8, mitigationActions: 15 },
  { date: '2025-10-02', mttd: 18, mtta: 12, mttn: 9, mttr: 50, receivedCases: 130, fpRatio: '10%', reopenedCases: 2, casesGreaterThan7d: 4, importantCases: 10, mitigationActions: 18 },
  { date: '2025-10-03', mttd: 14, mtta: 9, mttn: 7, mttr: 40, receivedCases: 110, fpRatio: '14%', reopenedCases: 4, casesGreaterThan7d: 6, importantCases: 7, mitigationActions: 12 },
];
const incidentSeverityDataECommerce: IncidentSeverityCount[] = [ { severity: 'Critical', count: 5 }, { severity: 'High', count: 15 }, { severity: 'Medium', count: 40 }, { severity: 'Low', count: 60 } ];
const slaTargetsECommerce: SlaTargets = { mttd: 20, mtta: 15, mttn: 10, mttr: 60 };
const improvementCasesECommerce: ImprovementCase[] = [
  { id: 'EC-IMP-01', title: 'Automate Triage for GCP IAM Alerts', description: 'Create a SOAR playbook to automatically enrich GCP IAM alerts with user role and recent activity data, assigning a provisional priority.', impactedKpis: ['MTTA', 'MTTN'], estimatedReduction: '~5 min', cost: 4000 },
  { id: 'EC-IMP-02', title: 'Develop GCP Firewall Rule Playbook', description: 'Automate the response to unauthorized firewall changes by creating a playbook that reverts the change and notifies the cloud security team.', impactedKpis: ['MTTR'], estimatedReduction: '~25 min', cost: 6000 },
  { id: 'EC-IMP-03', title: 'Integrate Web-App Anomaly Detection', description: 'Deploy a new use case in Google SecOps to detect anomalous behavior patterns on the e-commerce platform, reducing detection time for novel threats.', impactedKpis: ['MTTD'], estimatedReduction: '~15%', cost: 8000 },
];
const weeklyCaseTrendECommerce: WeeklyCaseTrendPoint[] = [
    { day: 'Day -6', resolvedCases: 18, avgMttr: 2.1, potentialMttrWithAI: 1.4 },
    { day: 'Day -5', resolvedCases: 22, avgMttr: 2.3, potentialMttrWithAI: 1.5 },
    { day: 'Day -4', resolvedCases: 15, avgMttr: 1.9, potentialMttrWithAI: 1.2 },
    { day: 'Day -3', resolvedCases: 25, avgMttr: 2.5, potentialMttrWithAI: 1.6 },
    { day: 'Day -2', resolvedCases: 20, avgMttr: 2.2, potentialMttrWithAI: 1.4 },
    { day: 'Day -1', resolvedCases: 19, avgMttr: 2.0, potentialMttrWithAI: 1.3 },
    { day: 'Today', resolvedCases: 28, avgMttr: 2.4, potentialMttrWithAI: 1.5 },
];


// Call Center Data
const alertsDataCallCenter: AlertData[] = [
    { caseId: 'CASE-201', caseTitle: 'aws_s3_bucket_public_access_granted', mttr: '10 min', creationTime: '2024-07-19 15:25 UTC', status: 'Closed', closeReason: 'Remediated', rootCause: 'Malicious Actor', priority: 'Critical', owner: 'Agent', tags: ['Cloud', 'AWS', 'Data', 'Call Center'], ttps: [{id: 'T1213', name: 'Data from Information Repositories'}] },
    { caseId: 'CASE-202', caseTitle: 'powershell_suspicious_script_execution', mttr: '2.5 hours', creationTime: '2024-07-18 11:05 UTC', status: 'Closed', closeReason: 'False Positive', rootCause: 'Expected Behavior', priority: 'Medium', owner: 'Tier2', tags: ['Endpoint', 'Execution', 'Call Center'], ttps: [{id: 'T1059.001', name: 'PowerShell'}] },
    { caseId: 'CASE-203', caseTitle: 'credential_phishing_attempt_on_agent_workstation', mttr: 'N/A', creationTime: '2024-07-20 14:00 UTC', status: 'Open', closeReason: 'N/A', rootCause: 'Unknown', priority: 'High', owner: 'Tier1', tags: ['Phishing', 'Endpoint', 'Call Center'], ttps: [{id: 'T1566', name: 'Phishing'}] },
    { caseId: 'CASE-204', caseTitle: 'unauthorized_vpn_access', mttr: '5 hours', creationTime: '2024-07-17 10:00 UTC', status: 'Closed', closeReason: 'Remediated', rootCause: 'Malicious Actor', priority: 'High', owner: 'Tier2', tags: ['Network', 'VPN', 'Call Center'], ttps: [{id: 'T1133', name: 'External Remote Services'}] },
];
const slaPerformanceDataCallCenter: SlaPerformanceMetric[] = [
  { date: '2025-10-01', mttd: 25, mtta: 18, mttn: 15, mttr: 75, receivedCases: 80, fpRatio: '18%', reopenedCases: 5, casesGreaterThan7d: 8, importantCases: 4, mitigationActions: 10 },
  { date: '2025-10-02', mttd: 28, mtta: 20, mttn: 16, mttr: 80, receivedCases: 95, fpRatio: '15%', reopenedCases: 4, casesGreaterThan7d: 7, importantCases: 6, mitigationActions: 14 },
  { date: '2025-10-03', mttd: 22, mtta: 16, mttn: 14, mttr: 70, receivedCases: 70, fpRatio: '20%', reopenedCases: 6, casesGreaterThan7d: 9, importantCases: 3, mitigationActions: 8 },
];
const incidentSeverityDataCallCenter: IncidentSeverityCount[] = [ { severity: 'Critical', count: 2 }, { severity: 'High', count: 10 }, { severity: 'Medium', count: 55 }, { severity: 'Low', count: 80 } ];
const slaTargetsCallCenter: SlaTargets = { mttd: 30, mtta: 20, mttn: 15, mttr: 90 };
const improvementCasesCallCenter: ImprovementCase[] = [
  { id: 'CC-IMP-01', title: 'Develop SOAR Playbook for S3 Public Access', description: 'Automate the response to S3 buckets being made public. The playbook will immediately revert the setting and create a high-priority ticket.', impactedKpis: ['MTTR'], estimatedReduction: '~45 min', cost: 6000 },
  { id: 'CC-IMP-02', title: 'Endpoint PowerShell Script Analysis', description: 'Implement a use case to baseline normal PowerShell activity on agent VDIs and alert on statistical deviations, improving detection of living-off-the-land attacks.', impactedKpis: ['MTTD'], estimatedReduction: '~20%', cost: 9000 },
  { id: 'CC-IMP-03', title: 'Automate Vishing Alert Enrichment', description: 'Enrich alerts related to suspicious call patterns with employee data from Active Directory to speed up analyst investigation.', impactedKpis: ['MTTA'], estimatedReduction: '~10 min', cost: 3000 },
];
const weeklyCaseTrendCallCenter: WeeklyCaseTrendPoint[] = [
    { day: 'Day -6', resolvedCases: 10, avgMttr: 4.5, potentialMttrWithAI: 2.8 },
    { day: 'Day -5', resolvedCases: 12, avgMttr: 4.8, potentialMttrWithAI: 3.0 },
    { day: 'Day -4', resolvedCases: 8, avgMttr: 4.2, potentialMttrWithAI: 2.5 },
    { day: 'Day -3', resolvedCases: 14, avgMttr: 5.1, potentialMttrWithAI: 3.2 },
    { day: 'Day -2', resolvedCases: 11, avgMttr: 4.6, potentialMttrWithAI: 2.9 },
    { day: 'Day -1', resolvedCases: 9, avgMttr: 4.3, potentialMttrWithAI: 2.7 },
    { day: 'Today', resolvedCases: 15, avgMttr: 5.0, potentialMttrWithAI: 3.1 },
];


// Mobile App Data
const alertsDataMobileApp: AlertData[] = [
    { caseId: 'CASE-301', caseTitle: 'azure_ad_risky_sign-in_detected', mttr: '15 min', creationTime: '2024-07-19 22:10 UTC', status: 'Closed', closeReason: 'Not Malicious', rootCause: 'Legit action', priority: 'Low', owner: 'Agent', tags: ['Account Based', 'Azure', 'Mobile App'], ttps: [{id: 'T1078', name: 'Valid Accounts'}] },
    { caseId: 'CASE-302', caseTitle: 'aws_lambda_function_modification', mttr: '45 min', creationTime: '2024-07-20 10:30 UTC', status: 'Closed', closeReason: 'Remediated', rootCause: 'Malicious Actor', priority: 'High', owner: 'Tier2', tags: ['Cloud', 'AWS', 'Mobile App'], ttps: [{id: 'T1078.004', name: 'Cloud Accounts'}] },
    { caseId: 'CASE-303', caseTitle: 'crowdstrike_credential_dumping_detected', mttr: '25 min', creationTime: '2024-07-20 08:50 UTC', status: 'Closed', closeReason: 'Remediated', rootCause: 'Malicious Actor', priority: 'Critical', owner: 'Agent', tags: ['Endpoint', 'Credentials', 'Mobile App'], ttps: [{id: 'T1003.001', name: 'LSASS Memory'}] },
];
const slaPerformanceDataMobileApp: SlaPerformanceMetric[] = [
  { date: '2025-10-01', mttd: 10, mtta: 5, mttn: 4, mttr: 30, receivedCases: 250, fpRatio: '8%', reopenedCases: 1, casesGreaterThan7d: 2, importantCases: 20, mitigationActions: 35 },
  { date: '2025-10-02', mttd: 12, mtta: 7, mttn: 5, mttr: 35, receivedCases: 280, fpRatio: '7%', reopenedCases: 1, casesGreaterThan7d: 1, importantCases: 25, mitigationActions: 40 },
  { date: '2025-10-03', mttd: 9, mtta: 4, mttn: 3, mttr: 28, receivedCases: 230, fpRatio: '9%', reopenedCases: 2, casesGreaterThan7d: 3, importantCases: 18, mitigationActions: 30 },
];
const incidentSeverityDataMobileApp: IncidentSeverityCount[] = [ { severity: 'Critical', count: 15 }, { severity: 'High', count: 40 }, { severity: 'Medium', count: 90 }, { severity: 'Low', count: 120 } ];
const slaTargetsMobileApp: SlaTargets = { mttd: 15, mtta: 10, mttn: 5, mttr: 45 };
const improvementCasesMobileApp: ImprovementCase[] = [
  { id: 'MA-IMP-01', title: 'Integrate Threat Intel for Risky Sign-ins', description: 'Correlate Azure AD risky sign-in alerts with real-time threat intelligence feeds to automatically escalate alerts from known malicious IPs.', impactedKpis: ['MTTD', 'MTTA'], estimatedReduction: '~8 min', cost: 5000 },
  { id: 'MA-IMP-02', title: 'Automated Containment for Credential Dumping', description: 'Create a SOAR playbook that automatically isolates an endpoint via CrowdStrike when a credential dumping TTP is detected.', impactedKpis: ['MTTR'], estimatedReduction: '~20 min', cost: 7000 },
  { id: 'MA-IMP-03', title: 'Serverless Function Baselining', description: 'Establish a baseline of normal behavior for critical Lambda functions and alert on deviations to detect code modifications or unauthorized execution.', impactedKpis: ['MTTD'], estimatedReduction: '~30%', cost: 10000 },
];
const weeklyCaseTrendMobileApp: WeeklyCaseTrendPoint[] = [
    { day: 'Day -6', resolvedCases: 35, avgMttr: 1.2, potentialMttrWithAI: 0.8 },
    { day: 'Day -5', resolvedCases: 40, avgMttr: 1.3, potentialMttrWithAI: 0.9 },
    { day: 'Day -4', resolvedCases: 33, avgMttr: 1.1, potentialMttrWithAI: 0.7 },
    { day: 'Day -3', resolvedCases: 45, avgMttr: 1.4, potentialMttrWithAI: 0.9 },
    { day: 'Day -2', resolvedCases: 38, avgMttr: 1.2, potentialMttrWithAI: 0.8 },
    { day: 'Day -1', resolvedCases: 36, avgMttr: 1.1, potentialMttrWithAI: 0.7 },
    { day: 'Today', resolvedCases: 48, avgMttr: 1.3, potentialMttrWithAI: 0.9 },
];

// --- Financial Data ---
const MDR_MONTHLY_COST = socData.annualBudget / 12;
const TOTAL_REVENUE = 1000000 + 2000000 + 4000000;
const ECOMMERCE_REVENUE_SHARE = 1000000 / TOTAL_REVENUE;
const CALLCENTER_REVENUE_SHARE = 2000000 / TOTAL_REVENUE;
const MOBILEAPP_REVENUE_SHARE = 4000000 / TOTAL_REVENUE;

const ecommerceMdrCost = Math.round(MDR_MONTHLY_COST * ECOMMERCE_REVENUE_SHARE);
const callCenterMdrCost = Math.round(MDR_MONTHLY_COST * CALLCENTER_REVENUE_SHARE);
const mobileAppMdrCost = Math.round(MDR_MONTHLY_COST * MOBILEAPP_REVENUE_SHARE);

export const serviceLineFinancialsData: { [key: string]: ServiceLineFinancials[] } = {
    'e-commerce': [
        { month: 'Jun', budget: 7700, mdrMonthlyCost: ecommerceMdrCost, potentialLoss: 1000000 }
    ],
    'call center': [
        { month: 'Jun', budget: 15400, mdrMonthlyCost: callCenterMdrCost, potentialLoss: 2000000 }
    ],
    'mobile application': [
        { month: 'Jun', budget: 30800, mdrMonthlyCost: mobileAppMdrCost, potentialLoss: 4000000 }
    ],
};

const unavailabilityImpact = [
    { serviceLine: 'E-commerce', monthlyLoss: 1000000 },
    { serviceLine: 'Call Center', monthlyLoss: 2000000 },
    { serviceLine: 'Mobile Application', monthlyLoss: 4000000 },
];

export const unavailabilityImpactData = unavailabilityImpact.map(item => {
    const hourlyLoss = item.monthlyLoss / (30 * 24); 
    return {
        name: item.serviceLine,
        sevenHourLoss: hourlyLoss * 7,
        twentyFourHourLoss: hourlyLoss * 24,
        seventyTwoHourLoss: hourlyLoss * 72,
    };
});

const aiActionPlan = [
    { id: 'PLAN-01', alertTitle: 'gcp_iam_anomalous_grant', affectedService: 'E-commerce', ttpId: 'T1078.004', ttpName: 'Cloud Accounts', playbookName: 'PB-GCP-IAM-Enrich-&-Triage', description: 'Enriches alert with user history, roles, and recent activity. Generates a summary for the analyst to accelerate investigation of potential account compromise.' },
    { id: 'PLAN-02', alertTitle: 'aws_s3_bucket_public_access_granted', affectedService: 'Call Center', ttpId: 'T1213', ttpName: 'Data from Information Repositories', playbookName: 'PB-AWS-S3-Auto-Remediate', description: 'Automatically reverts public access settings on critical S3 buckets and creates a high-priority ticket for root cause analysis, preventing data exposure.' },
    { id: 'PLAN-03', alertTitle: 'crowdstrike_credential_dumping_detected', affectedService: 'Mobile Application', ttpId: 'T1003.001', ttpName: 'LSASS Memory', playbookName: 'PB-CS-Isolate-Endpoint', description: 'Instantly isolates the affected endpoint from the network upon a high-confidence credential dumping alert, containing the threat and preventing lateral movement.' },
];

const aiMdrEfficiencyAnalysis = {
    agentName: "AI Agent: MDR Efficiency & Financial Impact Analysis",
    description: "This agent analyzes the financial value and risk of each business service against the cost of security operations (MDR) and improvement projects. It demonstrates how investing in security automation and efficient response directly protects revenue and provides a strong Return on Security Investment (ROSI).",
    analysis: [
        { serviceName: 'E-commerce', potentialDailyLoss: 33333, dailyMdrCost: Math.round(ecommerceMdrCost / 30), totalImprovementProjectCost: 18000, aiEfficiencyGain: "35% reduction in MTTR", analysis: "The daily cost of MDR and improvement projects is negligible compared to the potential daily loss. The investment in automation directly reduces the incident lifecycle, minimizing the window of financial impact during a security event and maximizing revenue protection." },
        { serviceName: 'Call Center', potentialDailyLoss: 66667, dailyMdrCost: Math.round(callCenterMdrCost / 30), totalImprovementProjectCost: 18000, aiEfficiencyGain: "40% reduction in MTTR", analysis: "For the call center, operational continuity is key. The combined security investment is a small fraction of the daily revenue at risk. AI-driven automation is critical for this service to meet its longer RTO and prevent substantial financial and reputational damage from downtime." },
        { serviceName: 'Mobile Application', potentialDailyLoss: 133333, dailyMdrCost: Math.round(mobileAppMdrCost / 30), totalImprovementProjectCost: 22000, aiEfficiencyGain: "30% reduction in MTTR", analysis: "As the highest revenue generator, any downtime has a massive financial impact. The security investment is essential insurance. The AI efficiency gains ensure that the security team can meet the aggressive 1-hour RTO, making the service resilient against fast-moving threats." },
    ]
};

export const resilienceData = {
    biaProcessData,
    rtoSummaryData,
    serviceLineFinancialsData,
    unavailabilityImpactData,
    aiActionPlan,
    aiMdrEfficiencyAnalysis,
    ecommerce: {
        alerts: alertsDataECommerce,
        slaPerformance: slaPerformanceDataECommerce,
        incidentSeverity: incidentSeverityDataECommerce,
        slaTargets: slaTargetsECommerce,
        improvementCases: improvementCasesECommerce,
        weeklyCaseTrend: weeklyCaseTrendECommerce,
    },
    callCenter: {
        alerts: alertsDataCallCenter,
        slaPerformance: slaPerformanceDataCallCenter,
        incidentSeverity: incidentSeverityDataCallCenter,
        slaTargets: slaTargetsCallCenter,
        improvementCases: improvementCasesCallCenter,
        weeklyCaseTrend: weeklyCaseTrendCallCenter,
    },
    mobileApp: {
        alerts: alertsDataMobileApp,
        slaPerformance: slaPerformanceDataMobileApp,
        incidentSeverity: incidentSeverityDataMobileApp,
        slaTargets: slaTargetsMobileApp,
        improvementCases: improvementCasesMobileApp,
        weeklyCaseTrend: weeklyCaseTrendMobileApp,
    }
};
