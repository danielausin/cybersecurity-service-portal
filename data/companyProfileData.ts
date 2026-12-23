import { CompanyProfileInfo, CmdbSource, BudgetCategory, StrategicProject, ProjectCostSummary, OptimizedBudgetAllocation, OptimizationAction, OptimizedProject } from '../types';

const companyProfileInfo: CompanyProfileInfo = {
  type: 'Financial',
  location: 'Spain',
  cloudAssets: ['Google GCP', 'Azure'],
  complianceFramework: 'ISO 27001',
  countries: ['Spain', 'Mexico', 'Argentina'],
  employees: 1500,
  businessServices: ['e-commerce', 'call center', 'mobile application'],
  serviceRevenue: [
    { service: 'E-commerce', revenue: '$1M/month' },
    { service: 'Call Center', revenue: '$2M/month' },
    { service: 'Mobile Application', revenue: '$4M/month' },
  ],
};

const cmdbSources: CmdbSource[] = [
  { id: 1, logSource: 'Crowdstrike EDR', details: 'Endpoint Detection and Response' },
  { id: 2, logSource: 'AWS', details: 'Amazon Web Services - Storage' },
  { id: 3, logSource: 'Azure', details: 'Azure hosting for VM and cloud services' },
  { id: 4, logSource: 'Google Workspace', details: 'Business Collaboration Tools' },
  { id: 5, logSource: 'Salesforce', details: 'CRM solution' },
  { id: 6, logSource: 'Microsoft Dynamics 365', details: 'ERP solution' },
  { id: 7, logSource: 'SAP S/4HANA Cloud', details: 'ERP solution' },
  { id: 8, logSource: 'Qualys', details: 'Vulnerability Management' },
  { id: 9, logSource: 'VMware Workspace ONE', details: 'MDM solution for Windows computers' },
  { id: 10, logSource: '50 Windows Server VMs in AWS', details: 'AWS Windows Server VMs' },
  { id: 11, logSource: 'Bitglass', details: 'CASB' },
  { id: 12, logSource: 'Data Lost Prevention', details: 'DLP' },
];

const budget: BudgetCategory[] = [
  { service: 'Vulnerability Management', cost: '80k/year' },
  { service: 'Monitoring and Response (SOC)', cost: '90k/year' },
  { service: 'Threat Intelligence', cost: '65k/year' },
  { service: 'Threat Hunting (Active Threat Search)', cost: '75k/year' },
  { service: 'ISMS Maintenance', cost: '90k/year' },
  { service: 'Security Technology Licenses for IS Protection', cost: '25k/year' },
  { service: 'Networking and Communications', cost: '90k/year' },
  { service: 'Identity Management', cost: '130k/year' },
  { service: 'Google Cloud Platform', cost: '7k/month' },
  { service: 'Amazon Web Services', cost: '5k/month' },
  { service: 'Microsoft Azure', cost: '2k/month' },
  { service: 'CASB', cost: '1k/month' },
  { service: 'DLP', cost: '2k/month' },
  { service: 'CMDB', cost: '3k/month' },
  { service: 'Advanced Protection', cost: '23k/month' },
];

const strategicProjects: { title: string; priority: string; projects: StrategicProject[] }[] = [
  {
    title: 'E-commerce and Web Security',
    priority: 'Availability and Transactions',
    projects: [
      { id: 'EC01', project: 'Advanced WAF & Tuning', objective: 'Deployment of an advanced Web Application Firewall (WAF) and fine-tuning to mitigate 95% of L7 attacks (Injections, Bots).', cost: 120000, start: 'Jan-26', end: 'Mar-26', type: 'External' },
      { id: 'EC02', project: 'Database Hardening', objective: 'Strengthening the security of critical transaction databases (SQLi, IDOR) at the code and configuration level.', cost: 2400, start: 'Feb-26', end: 'Jun-26', type: 'Internal' },
      { id: 'EC03', project: 'API Penetration Testing', objective: 'Quarterly security audits of all APIs handling e-commerce and payment traffic.', cost: 60000, start: 'Jan-26', end: 'Dec-26', type: 'External' },
      { id: 'EC04', project: 'Anti-Fraud Program', objective: 'Integration of Threat Intelligence and Machine Learning solutions to detect and block fraudulent transactions.', cost: 12000, start: 'Apr-26', end: 'May-26', type: 'External' },
    ]
  },
  {
    title: 'Mobile Application Security',
    priority: 'Integrity and User Confidentiality',
    projects: [
      { id: 'MA01', project: 'SAST/DAST in Mobile CI/CD', objective: 'Integration of code scanning (SAST) and runtime analysis (DAST) tools directly into the mobile development pipeline.', cost: 4800, start: 'Jan-26', end: 'Jan-26', type: 'Internal' },
      { id: 'MA02', project: 'MFA Implementation', objective: 'Implementation of mandatory multi-factor authentication in the mobile application.', cost: 50000, start: 'Mar-26', end: 'May-26', type: 'Internal' },
      { id: 'MA03', project: 'Runtime Application Self-Protection (RASP)', objective: 'Deployment of RASP to protect code on the user\'s device against reverse engineering and tampering.', cost: 7200, start: 'Jun-26', end: 'Oct-26', type: 'External' },
      { id: 'MA04', project: 'Secrets Management', objective: 'Implementation of a centralized solution for the secure management of API keys and tokens within the source code.', cost: 40000, start: 'Jan-26', end: 'Mar-26', type: 'Internal' },
    ]
  },
  {
    title: 'Call Center and Data Security',
    priority: 'Compliance and Access Control',
    projects: [
        { id: 'CC01', project: 'DLP for Sensitive Data', objective: 'Implementation of Data Loss Prevention (DLP) on Call Center agent endpoints and across the network for PII/PCI data.', cost: 4800, start: 'Jan-26', end: 'Jan-26', type: 'Internal' },
        { id: 'CC02', project: 'Recording and Log Auditing', objective: 'Implementation of analysis tools to identify mentions of sensitive data (PCI) in voice recordings and chat logs.', cost: 85000, start: 'Mar-26', end: 'Jul-26', type: 'External' },
        { id: 'CC03', project: 'Access Control Review', objective: 'Re-engineering of roles and privileges to enforce a strict Least Privilege principle for all agents.', cost: 30000, start: 'Jan-26', end: 'Apr-26', type: 'Internal' },
        { id: 'CC04', project: 'Data-at-Rest Protection', objective: 'Disk or file-level encryption on all servers containing Call Center information.', cost: 40000, start: 'Feb-26', end: 'May-26', type: 'Internal' },
    ]
  },
  {
    title: 'Governance, Risk, and Compliance (GRC)',
    priority: 'Strategic / Cross-Service',
    projects: [
        { id: 'GR01', project: 'ISO 27001 Certification', objective: 'Initiation and completion of the project to obtain ISMS (Information Security Management System) certification.', cost: 48000, start: 'Jan-26', end: 'Sep-26', type: 'Internal' },
        { id: 'GR02', project: 'Formal TPRM Program', objective: 'Creation and execution of a formal Third-Party Risk Management program.', cost: 24000, start: 'Feb-26', end: 'May-26', type: 'External' },
        { id: 'GR03', project: 'Risk Metrics (Board Reporting)', objective: 'Implementation of an executive dashboard to report quantified residual risk to the Board of Directors.', cost: 7200, start: 'Mar-26', end: 'Apr-26', type: 'Internal' },
        { id: 'GR04', project: 'Crisis Simulation (BCP/DR)', objective: 'Conducting an annual disaster recovery (DR) and business continuity (BCP) drill for critical services.', cost: 2400, start: 'Oct-26', end: 'Oct-26', type: 'Internal' },
    ]
  },
  {
    title: 'Operations and Technology (SOC & Core Security)',
    priority: 'SOC & Core Security',
    projects: [
        { id: 'OP01', project: 'SIEM/SOAR Tuning', objective: 'Optimization of rules, noise reduction, and automation of L1/L2 response to reduce MTTR/MTTC.', cost: 4800, start: 'Jan-26', end: 'Feb-26', type: 'External' },
        { id: 'OP02', project: 'Google SecOps Integration', objective: 'Migration of key playbooks to the Google SecOps platform (as an AI agent) to automate triage and enrichment.', cost: 4800, start: 'Mar-26', end: 'Mar-26', type: 'External' },
        { id: 'OP03', project: 'Microsegmentation', objective: 'Implementation of network microsegmentation to isolate critical assets and limit lateral movement in case of a breach.', cost: 12000, start: 'Jun-26', end: 'Dec-26', type: 'External' },
        { id: 'OP04', project: 'PAM (Privileged Access Mgt.)', objective: 'Deployment of a Privileged Access Management solution to control and log all high-level access sessions.', cost: 36000, start: 'Apr-26', end: 'Oct-26', type: 'External' },
    ]
  }
];

const projectCostSummary: ProjectCostSummary[] = [
    { category: 'I. E-commerce & Web', cost: 194400, justification: 'Emphasis on protecting revenue and reputation of the sales platform.' },
    { category: 'II. Mobile Applications', cost: 102000, justification: 'Necessary investment for the secure development (Security by Design) of the growth platform.' },
    { category: 'III. Call Center & Data', cost: 159800, justification: 'Focused on regulatory compliance (PCI/PII) and preventing data loss.' },
    { category: 'IV. GRC & Strategy', cost: 81600, justification: 'Drives organizational maturity (ISO 27001) and proactive risk management.' },
    { category: 'V. Operations & Technology', cost: 57600, justification: 'Investment in efficiency (AI/SOAR) and core infrastructure resilience (Microsegmentation, PAM).' },
];

const currentBudgetAllocation: OptimizedBudgetAllocation[] = [
    { name: 'ISMS Maintenance', current: 90000, optimized: 0, change: 0 },
    { name: 'Threat Intel & Hunting', current: 140000, optimized: 0, change: 0 },
    { name: 'VM & Pentesting', current: 80000, optimized: 0, change: 0 },
    { name: 'SOC Services', current: 90000, optimized: 0, change: 0 },
];

const optimizedBudgetAllocation: OptimizedBudgetAllocation[] = [
    { name: 'ISMS Maintenance', current: 90000, optimized: 85000, change: -5000 },
    { name: 'Threat Intel & Hunting', current: 140000, optimized: 160000, change: 20000 },
    { name: 'VM & Pentesting', current: 80000, optimized: 90000, change: 10000 },
    { name: 'SOC Services', current: 90000, optimized: 65000, change: -25000 },
];

const optimizationActions: OptimizationAction[] = [
    {
        title: 'Reallocate SOC spend towards automation',
        recommendation: "Reallocate 27% ($25,000) of the manual SOC monitoring budget to fund the 'Google SecOps Integration' and 'SIEM/SOAR Tuning' projects.",
        outcome: 'Reduce Mean Time to Respond (MTTR) by 30% and free up 1.5 FTEs, resulting in a projected net saving of $90,000 in the first year after project completion.'
    },
    {
        title: 'Increase Proactive Threat Hunting Investment',
        recommendation: 'Allocate an additional $20,000 to proactive threat hunting by leveraging the savings from SOC optimization.',
        outcome: 'Increase detection of novel TTPs by 15%, reducing the likelihood of a major breach by an estimated 5% (potential loss avoidance of $350,000 based on average breach cost).'
    },
    {
        title: 'Prioritize GRC for Long-Term ROI',
        recommendation: "Use initial budget optimization savings to accelerate the 'ISO 27001 Certification' and 'Formal TPRM Program' projects.",
        outcome: 'Improve customer trust and unlock new business opportunities by demonstrating a certified security posture, projecting a 2% revenue increase over 24 months.'
    },
    {
        title: 'Consolidate VM & EDR Tooling',
        recommendation: "Evaluate consolidating Vulnerability Management (Qualys) and EDR (Crowdstrike) under a single vendor with a unified platform.",
        outcome: "Potential 15% reduction in licensing costs ($15,750/year) and improved operational efficiency by reducing tool sprawl."
    },
    {
        title: 'Shift Pentesting to be Threat-Informed',
        recommendation: "Reduce broad-scope, compliance-driven pentesting and reallocate budget to targeted, continuous API penetration testing (Project EC03) for the e-commerce platform.",
        outcome: "Focus resources on the highest-risk attack surface, directly reducing the risk of a breach on the primary revenue-generating service."
    },
    {
        title: 'Defer Non-Critical Infrastructure Hardening',
        recommendation: "Postpone hardening projects for internal, low-impact systems and prioritize projects protecting critical data and transaction paths (e.g., EC02).",
        outcome: "Free up $50,000 in immediate capital and internal resources to be re-invested in high-priority GRC and technology projects."
    },
    {
        title: 'Optimize Cloud Security with Native Tools',
        recommendation: "Replace certain third-party cloud security tools with native solutions (e.g., Google Security Command Center, Azure Defender) where feature parity exists.",
        outcome: "Reduce annual licensing costs by $30,000 and leverage existing cloud spend for better integration and visibility."
    },
    {
        title: 'Accelerate Privileged Access Management (PAM)',
        recommendation: "Increase the budget for the PAM project (OP04) by 10% to accelerate its completion by 2 months.",
        outcome: "Drastically reduce the risk of credential theft and lateral movement. The accelerated timeline reduces risk exposure worth an estimated $250,000."
    },
    {
        title: 'Implement RASP for Mobile App Security',
        recommendation: "Invest in Runtime Application Self-Protection (RASP) for the mobile app (Project MA03) to reduce reliance on frequent, costly manual DAST.",
        outcome: "Shift from periodic testing to continuous protection, reducing the annual pentesting budget for mobile by 40% while improving real-time security."
    },
    {
        title: 'Gamify Security Awareness Training',
        recommendation: "Replace traditional, consultant-led annual training with a lower-cost, continuous gamified training platform.",
        outcome: "Increase employee engagement and phishing resilience by 25% while cutting annual training costs by $20,000."
    }
];

const optimizedProjects: OptimizedProject[] = [
  {
    id: 'OP02',
    project: 'Google SecOps Integration',
    originalCost: 180000,
    optimizedCost: 150000,
    change: -30000,
    justification: "Focus on automating the top 5 most frequent incident types first (Phase 1). Defer less common playbooks to Phase 2, reducing initial external consultant costs.",
    type: 'External'
  },
  {
    id: 'EC01',
    project: 'Advanced WAF & Tuning',
    originalCost: 120000,
    optimizedCost: 90000,
    change: -30000,
    justification: "Utilize the native advanced WAF capabilities within our existing cloud provider (GCP Cloud Armor) instead of procuring a new third-party solution, reducing licensing and integration overhead.",
    type: 'Internal'
  },
  {
    id: 'GR02',
    project: 'Formal TPRM Program',
    originalCost: 60000,
    optimizedCost: 25000,
    change: -35000,
    justification: "Leverage internal GRC team to build the framework and use a lower-cost SaaS platform for vendor questionnaires, avoiding expensive consulting fees for the initial setup.",
    type: 'Internal'
  },
  {
    id: 'MA03',
    project: 'Runtime Application Self-Protection (RASP)',
    originalCost: 95000,
    optimizedCost: 0,
    change: -95000,
    justification: "Defer RASP investment. Reallocate funds to strengthen SAST/DAST in the CI/CD pipeline (MA01), addressing vulnerabilities earlier at a lower cost.",
    type: 'External'
  },
  {
    id: 'OP01',
    project: 'SIEM/SOAR Tuning',
    originalCost: 100000,
    optimizedCost: 120000,
    change: 20000,
    justification: "Increase investment. Enhanced tuning and automation provide a high ROI by reducing SOC analyst workload and accelerating MTTR, directly supporting SOC optimization goals.",
    type: 'Internal'
  }
];

export const companyProfileData = {
  companyProfileInfo,
  cmdbSources,
  budget,
  strategicProjects,
  projectCostSummary,
  currentBudgetAllocation,
  optimizedBudgetAllocation,
  optimizationActions,
  optimizedProjects,
};