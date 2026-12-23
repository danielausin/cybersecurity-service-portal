export enum UserRole {
  StrategicCISO = 'Strategic CISO',
  TechnicalCISO = 'Technical CISO',
  SecurityComplianceLead = 'Security Compliance & Governance Lead',
}

export interface TrendPoint {
  month: string;
  [key: string]: any;
}

export interface KpiData {
  title: string;
  metric: string;
  value: string;
  description: string;
  trendData: { month: string; value: number }[];
}

export interface DashboardKpi {
  title: string;
  metric: string;
  value: string;
  description: string;
  trendData: { month: string; value: number }[];
  relatedProjects: string[]; // Project IDs
}

export interface VulnerabilityMetrics {
  penTests: number;
  hardening: number;

  reported: number;
  remediated: number;
  accepted: number;
}

export interface VulnerabilityTrendPoint {
    month: string;
    reported: number;
    remediated: number;
    accepted: number;
}

export interface PenetrationTest {
  serviceLine: 'Ecommerce' | 'Call Center' | 'App Mobile';
  type: 'DAST' | 'SAST';
  standard: 'OWASP' | 'MOWASP/MASVS';
  assetName: string;
  status: 'In Progress' | 'Completed' | 'Retesting';
  vector: string;
  criticality: 'Critical' | 'High' | 'Medium' | 'Low';
  vulnerabilityName: string;
  isCriticalInIsms: boolean;
  isUnderThreatProfile: boolean;
  campaignTtpId?: string;
}

export interface HardeningProject {
    assetName: string;
    status: 'In Progress' | 'Completed';
    patchAvailable: boolean;
    workaroundFixed: boolean;
    isCriticalInIsms: boolean;
    isUnderThreatProfile: boolean;
    campaignTtpId?: string;
}

export interface ScanningProject {
    projectName: string;
    vulnerabilitiesFound: number;
    remediationPlanAvailable: boolean;
    vulnerabilityName: string;
    status: 'In Progress' | 'Pending' | 'Planning';
    coversCriticalAssets: boolean;
    coversThreatProfileAssets: boolean;
    campaignTtpId?: string;
}

export interface TechnicalAudit {
  name: string;
  status: string;
  assets: string[];
  hours: number;
  cost: number;
}

export interface AssetVulnerabilityDetail {
  assetName: string;
  cvss: string;
  vulnerabilityCode: string;
  isCriticalInIsms: boolean;
  isUnderThreatProfile: boolean;
  campaignTtpId?: string;
}

export interface ServiceLineExposure {
  name: string;
  topCvss: number;
  patchAdoptionRate: number;
}

export interface PrioritizedHardeningPlanItem {
    assetName: string;
    priority: 'Critical' | 'High' | 'Medium';
    vulnerabilityCode: string;
    cvss: string;
    isCriticalInIsms: boolean;
    isUnderThreatProfile: boolean;
    campaignTtpId?: string;
    recommendedAction: string;
    estimatedHours: number;
    deadline: string;
    cost: number;
}

export interface BudgetItem {
  item: string;
  category: string;
  cost: number;
}

export interface ServiceLineBudgetTrendPoint {
  month: string;
  ecommerce: number;
  callCenter: number;
  mobileApp: number;
}

export interface SocMetric {
  name: string;
  value: string;
  description: string;
}

export interface TTPMapping {
  ttp: string;
  ttpId: string;
  rules: number;
  useCases: number;
  playbooks: number;
}

export interface UncoveredTTP {
  ttp: string;
  ttpId: string;
  inventoryRules: number;
  playbooks: number;
}

export interface DataVolume {
  source: string;
  volume: number;
}

export interface CostBreakdown {
  source: string;
  ingestion: number;
  storage: number;
  retention: number;
  total: number;
}

export interface MonthlyCostBreakdownPoint {
  month: string;
  [source: string]: number | string;
}

export interface NewLogSource {
  source: string;
  events: string;
  projectedGB: number;
  projectedCost: number;
}

export interface RuleToAction {
  name: string;
  ttp: string;
  ttpId: string;
  playbookToDevelop: string;
}

export interface Playbook {
  name: string;
}

export interface AvailableAutomation {
  source: string;
  rules: { name: string }[];
  playbooks: Playbook[];
}

export interface AlertsBySource {
  source: string;
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface HighImpactIncidents {
  id: number;
  serviceLine: string;
  type: string;
  count: number;
}

export interface MitreTacticCoverage {
  tactic: string;
  percentage: number;
  coveredTtps: number;
  totalTtps: number;
}

export interface MitreTacticSpiralData {
    tactic: string;
    uncovered: number;
    newlyCovered: number;
}

export interface SlaMttrPerformance {
  severity: string;
  responseTime: string;
  resolutionTarget: string;
  lastMonthPerformance: string;
  currentMonthPerformance: string;
}

export interface NewUseCase {
    id: number;
    source: string;
    name: string;
    complexity: 'High' | 'Medium' | 'Low';
    effortHours: number;
    cost: number;
}

export interface ServiceLineConsumption {
    month: string;
    ecommerceVolume: number;
    ecommerceCost: number;
    callCenterVolume: number;
    callCenterCost: number;
    mobileAppVolume: number;
    mobileAppCost: number;
}

export interface AiSocLogSourceOptimization {
  id: number;
  logSource: string;
  traditionalSocCost: number;
  aiReductionPercent: number;
  optimizedSocCost: number;
  justification: string;
}


export interface ThreatProfile {
  industry: string;
  location: string;
  cloudAssets: string[];
  campaigns: string[];
  actors: string[];
  malware: string[];
}

export interface NewCyberCampaign {
  campaignName: string;
  ttp: string;
  vendorFeed: 'SOCRadar' | 'TrendMicro' | 'Palo Alto Unit 42' | 'Recorded Future' | 'BitSight' | 'Kaspersky' | 'Google TAG' | 'Microsoft MSTIC';
  detections: { platform: string; enabled: number; disabled: number }[];
}

export interface TargetSystem {
  systemName: string;
  os: string;
  vulnerability: string;
  cvss: number;
  patchAvailable: boolean;
  vendor: string;
}

export interface AttackedCompany {
  name: string;
  source: string;
}

export interface ProactiveThreatHunt {
  campaign: string;
  iocs: { type: string; value: string; ttpId: string }[];
  ioas: { type: string; description: string; ttpId: string }[];
}

export interface ProactiveHuntMetrics {
  iocs: number;
  ioas: number;
  campaignsInProgress: number;
  campaignsCompleted: number;
}

export interface CompromisedAsset {
  assetName: string;
  status: string;
  actionGuide: string;
}

export interface StolenCredential {
  credential: string;
  source: string;
}

export interface MaliciousDomain {
  domain: string;
  status: string;
}

export interface DetectedMalware {
  name: string;
  hash: string;
}

export interface BudgetRiskTrendPoint {
  month: string;
  budget: number;
  riskReduction: number;
  potentialLoss: number;
}

export interface AffectedSystem {
  name: string;
  edr: boolean;
  vm: boolean;
  inventoried: boolean;
  isCritical: boolean;
  serviceLine: string;
  inherentRisk: string;
  residualRisk: string;
  exposureScoring: number;
  platformCriticality: string;
  residualRiskActual: string;
}

export interface ThreatMaturityDetail {
  ttpId: string;
  ttpName: string;
  actors: string[];
  malware: string[];
  activatedRules: number;
  availableRules: number;
  affectedSystems: AffectedSystem[];
  ruleBreakdown: RuleBreakdown[];
}

export interface PlatformUseCases {
  platform: string;
  activated: string[];
  notActivated: string[];
}

export interface RuleBreakdown {
  platform: string;
  activated: number;
  available: number;
  notActivated: string[];
}

export interface IsoControlTtpMapping {
  controlId: string;
  controlName: string;
  ttpId: string;
  ttpName: string;
  maturity: number;
  impact: string;
  ruleBreakdown: RuleBreakdown[];
}

export interface NistControlTtpMapping {
  controlId: string;
  controlName: string;
  ttpId: string;
  ttpName: string;
  maturity: number;
  impact: string;
}

export interface ComplianceFrameworkCoverage {
  subject: string;
  maturity: number;
  potentialMaturity: number;
  fullMark: number;
}

export interface RiskDetail {
  c: string;
  i: string;
  a: string;
}

export interface IsmsCriticalAsset {
  name: string;
  typology: string;
  serviceLine: string;
  inherentRisk: RiskDetail;
  residualRisk: RiskDetail;
  campaigns: string[];
  ttps: string[];
  detectionRules: { activated: number; available: number };
  riskAnalysisStatus?: 'Completed' | 'In Progress' | 'Pending';
}

export interface RuleDeploymentProject {
  assetName: string;
  serviceLine: string;
  os: string;
  impact: string;
  rulesToActivate: {
    crowdstrike: string[];
    azureDefender: string[];
    googleSecops: string[];
  };
  cost: number;
  deadline: string;
}

export interface IsmsBudgetItem {
  item: string;
  category: string;
  status?: string;
  cost: number;
}

export interface DocumentationItem {
  name: string;
  type: 'Policy' | 'Procedure';
  status: 'Drafted' | 'Pending Review' | 'Approved';
  cost: number;
}

export interface ProviderAnalysis {
    providerName: string;
    status: 'In Progress' | 'Completed';
    maturityScore: number;
    summary: string;
}

export interface RiskTreatmentProject {
    projectName: string;
    serviceLine: string;
    schedule: string;
    endDate: string;
    hours: number;
    cost: number;
}

export interface RiskBudgetTrendPoint {
    month: string;
    riskTreatmentCost: number;
    riskReductionImpact: number;
    potentialLoss: number;
    revenue: number;
    initialPotentialLoss: number;
}

export interface ThreatIntelFinancialTrendPoint {
  month: string;
  budgetConsumption: number;
  riskReduction: number;
  potentialLoss: number;
  ecommerceRevenue: number;
  callCenterRevenue: number;
  mobileAppRevenue: number;
}

export interface NegativeImpactScenario {
  id: number;
  vectorName: string;
  vectorDescription: string;
  ttps: { id: string; name: string }[];
  targetAssets: string[];
  potentialLoss: {
    ecommerce: number;
    callCenter: number;
    mobileApp: number;
    total: number;
  };
}

// Company Profile Types
export interface CompanyProfileInfo {
  type: string;
  location: string;
  cloudAssets: string[];
  complianceFramework: string;
  countries: string[];
  employees: number;
  businessServices: string[];
  serviceRevenue: { service: string; revenue: string }[];
}

export interface CmdbSource {
  id: number;
  logSource: string;
  details: string;
}

export interface BudgetCategory {
  service: string;
  cost: string;
}

export interface StrategicProject {
  id: string;
  project: string;
  objective: string;
  cost: number;
  start: string;
  end: string;
  type: 'Internal' | 'External';
}

export interface ProjectCostSummary {
  category: string;
  cost: number;
  justification: string;
}

export interface OptimizedBudgetAllocation {
  name: string;
  current: number;
  optimized: number;
  change: number;
}

export interface OptimizationAction {
  title: string;
  recommendation: string;
  outcome: string;
}

export interface OptimizedProject {
  id: string;
  project: string;
  originalCost: number;
  optimizedCost: number;
  change: number;
  justification: string;
  type: 'Internal' | 'External';
}

export interface ServiceLineLossTrendPoint {
  month: string;
  budget: number;
  ecommerceLoss: number;
  callCenterLoss: number;
  mobileAppLoss: number;
}

// Attack Surface Management
export interface AsmAsset {
  id: string;
  assetType: string;
  identifier: string;
  primaryEntity: string;
  subsidiary: string;
  servicePlatform: string;
  exposureDetails: string;
  criticality: 'Critical' | 'High' | 'Medium' | 'Low';
  discoveryMethod: string;
  notes: string;
}

export interface AsmVulnerability {
    assetId: string;
    identifier: string;
    component: string;
    issueType: 'CVE' | 'Misconfiguration' | 'Policy Violation';
    details: string;
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
    remediation: string;
    status: 'Open';
    exploitability: string;
}

export interface AsmRisk {
    assetId: string;
    issueDetails: string;
    severity: string;
    exploitabilityContext: string;
    assetBusinessCriticality: string;
    highValueDataProximity: string;
    adjustedRiskScore: number;
    remediationUrgency: 'IMMEDIATE' | 'HIGH' | 'MEDIUM' | 'LOW';
    recommendedAction: string;
}

export interface AsmInternalAsset {
  id: string;
  assetType: string;
  identifier: string;
  primaryEntity: string;
  cmdb: string;
  servicePlatform: string;
  exposureDetails: string;
  criticality: 'Critical' | 'High' | 'Medium' | 'Low';
  discoveryMethod: string;
  notes: string;
}

export interface AsmInternalVulnerability {
  assetId: string;
  identifier: string;
  component: string;
  issueType: 'CVE' | 'Misconfiguration' | 'Policy Violation';
  details: string;
  severity: string;
  remediation: string;
  status: 'Open';
  exploitability: string;
}

export interface AsmInternalRisk {
  assetId: string;
  issueDetails: string;
  severity: string;
  exploitabilityContext: string;
  ismsAssetCriticality: string;
  highValueDataProximity: string;
  adjustedRiskScore: number;
  remediationUrgency: 'IMMEDIATE' | 'HIGH' | 'MEDIUM' | 'LOW';
  recommendedAction: string;
}

export interface AiActionPlanItem {
  priority: number;
  recommendedAction: string;
  affectedAssets: string[];
  securityTechnologies: string;
  justification: string;
  optimizedCost: number;
  estimatedHours: number;
}

// Defense Surface
export interface CtiCampaign {
  campaignName: string;
  threatGroup: string;
  malwareUsed: string;
  ttps: string;
}

export interface VulnerabilityScannerAsset {
  assetName: string;
  ipAddress: string;
  ttpIdName: string;
  cvssScore: string;
  associatedCampaign: string;
  patchAvailable: 'Yes' | 'No';
  activatedPolicy: string;
  notActivatedPolicy: string;
}

export interface EdrAsset {
  assetName: string;
  ttpIdName: string;
  malware: string;
  edrRuleIdName: string;
  ruleActivated: 'Y' | 'N';
  mitigationStatus: 'Detection' | 'Prevention' | 'None';
}

export interface UseCase {
  useCaseName: string;
  ttpId: string;
  ttpTactic: string;
  logSource: string;
  active: 'Y' | 'N';
  alertsLast30Days: number | 'N/A';
  falsePositivesLast30Days: number | 'N/A';
  actionResponse: string | 'N/A';
}

// Resilience
export interface BiaProcess {
  id: number;
  process: string;
  owner: string;
  application: string;
  financialImpact: number;
  rto: string;
  rpo: string;
  dependencies: string;
  notes: string;
}

export interface RtoSummary {
  service: string;
  platform: string;
  rto: string;
  rpo: string;
  monthlyValue: string;
  criticality: 'Critical' | 'High' | 'Medium' | 'Low';
}

export interface AlertData {
    caseId: string;
    caseTitle: string;
    mttr: string;
    creationTime: string;
    status: 'Open' | 'Closed' | 'In Progress';
    closeReason: 'Not Malicious' | 'False Positive' | 'Remediated' | 'N/A';
    rootCause: 'Legit action' | 'Expected Behavior' | 'Malicious Actor' | 'Unknown';
    priority: 'Low' | 'Medium' | 'High' | 'Critical';
    owner: 'Tier1' | 'Tier2' | 'Agent';
    tags: string[];
    ttps: { id: string; name: string }[];
}

export interface ServiceLineFinancials {
    month: string;
    budget: number;
    mdrMonthlyCost: number;
    potentialLoss: number;
}

export interface SlaPerformanceMetric {
  date: string;
  mttd: number; // Mean Time to Detect (min)
  mtta: number; // Mean Time to Acknowledge (min)
  mttn: number; // Mean Time to Notify (min)
  mttr: number; // Mean Time to Resolve (min)
  receivedCases: number;
  fpRatio: string; // e.g., "12%"
  reopenedCases: number;
  casesGreaterThan7d: number;
  importantCases: number;
  mitigationActions: number;
}

export interface SlaTargets {
  mttd: number;
  mtta: number;
  mttn: number;
  mttr: number;
}

export interface IncidentSeverityCount {
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
    count: number;
}

export interface ImprovementCase {
  id: string;
  title: string;
  description: string;
  impactedKpis: ('MTTD' | 'MTTA' | 'MTTN' | 'MTTR')[];
  estimatedReduction: string;
  cost: number;
}

export interface AnalystPerformance {
  id: string;
  name: string;
  team: 'Tier 1' | 'Tier 2' | 'Threat Hunting';
  casesHandled: number;
  detectionAccuracy: number; // percentage
  avgResolutionTime: number; // in minutes
}

export interface ResourceOptimizationTrendPoint {
  month: string;
  automatedCases: number;
  agentCases: number;
}

// DORA Types
export interface DoraKpiData extends KpiData {
    targetValue: string;
    pageLink: string;
}

export interface IctRiskReview {
    assetName: string;
    reviewDate: string;
    edr: boolean;
    vm: boolean;
    inventoried: boolean;
    topCvss: number;
    exposureScoring: number;
    detectionMaturity: number; // %
}

export interface VulnerabilityRemediation {
    vulnerabilityCode: string;
    assetName: string;
    criticality: 'Critical' | 'High' | 'Medium' | 'Low';
    reportedDate: string;
    remediationDeadline: string; // SLA deadline
    remediationDate?: string; // Actual date
    status: 'Remediated' | 'Pending' | 'Overdue';
    associatedProject: string; // Project ID
}

// Chatbot Types
export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
}
