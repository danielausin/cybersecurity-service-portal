import { companyProfileData } from './companyProfileData';
import { StrategicProject } from '../types';

export interface BusinessObjective {
  id: string;
  name: string;
  description: string;
  businessService: 'E-commerce' | 'Mobile Application' | 'Call Center' | 'GRC' | 'Operations' | 'Cross-functional';
  alignedProjects: string[]; // project IDs
}

export const businessObjectives: BusinessObjective[] = [
  {
    id: 'OBJ-01',
    name: 'Enhance E-commerce Transaction Security & Availability',
    description: 'Protect the primary revenue stream by hardening web applications, databases, and payment processing against common and advanced threats.',
    businessService: 'E-commerce',
    alignedProjects: ['EC01', 'EC02', 'EC03', 'EC04'],
  },
  {
    id: 'OBJ-02',
    name: 'Secure Mobile Application Development & User Data',
    description: 'Ensure the integrity of the mobile app and protect user confidentiality by integrating security into the development lifecycle and runtime environment.',
    businessService: 'Mobile Application',
    alignedProjects: ['MA01', 'MA02', 'MA03', 'MA04'],
  },
  {
    id: 'OBJ-03',
    name: 'Protect Call Center Data & Ensure Compliance',
    description: 'Safeguard sensitive customer data (PII/PCI) and maintain regulatory compliance within the call center operations.',
    businessService: 'Call Center',
    alignedProjects: ['CC01', 'CC02', 'CC03', 'CC04'],
  },
  {
    id: 'OBJ-04',
    name: 'Achieve and Maintain Industry-Standard Compliance',
    description: 'Obtain and maintain key certifications like ISO 27001 to demonstrate security maturity, manage third-party risk, and report effectively to the board.',
    businessService: 'GRC',
    alignedProjects: ['GR01', 'GR02', 'GR03', 'GR04'],
  },
  {
    id: 'OBJ-05',
    name: 'Improve SOC Efficiency and Infrastructure Resilience',
    description: 'Enhance detection and response capabilities through automation and strengthen core infrastructure against lateral movement and privileged access abuse.',
    businessService: 'Operations',
    alignedProjects: ['OP01', 'OP02', 'OP03', 'OP04'],
  },
];

const allProjects = companyProfileData.strategicProjects.flatMap(cat => cat.projects);
const getProject = (id: string): StrategicProject | undefined => allProjects.find(p => p.id === id);

export const alignmentData = {
    totalProjects: allProjects.length,
    totalBudget: allProjects.reduce((sum, p) => sum + p.cost, 0),
    objectives: businessObjectives.map(obj => {
        const projects = obj.alignedProjects.map(getProject).filter((p): p is NonNullable<typeof p> => !!p);
        const budget = projects.reduce((sum, p) => sum + (p?.cost || 0), 0);
        return {
            ...obj,
            projectCount: projects.length,
            budget,
            projects,
        };
    })
};

export const projectStatusData = {
  statuses: [
    {
      projectId: 'GR01',
      status: 'At Risk',
      calendarDeviation: '+2 weeks',
      budgetDeviation: '+$8,000',
      riskDetected: 'Resource constraints; scope creep identified in ISMS design phase.',
      mitigationPlan: 'Allocate additional senior consultant for 40 hours; formal change request process initiated for scope changes.',
    },
    {
      projectId: 'OP02',
      status: 'On Track',
      calendarDeviation: 'None',
      budgetDeviation: 'On Budget',
      riskDetected: 'Dependency on client-side firewall change for final testing.',
      mitigationPlan: 'Confirmed change window with client network team; daily sync scheduled for final week.',
    },
    {
      projectId: 'EC04',
      status: 'On Track',
      calendarDeviation: 'None',
      budgetDeviation: '-$1,500',
      riskDetected: 'Initial solution design was overly complex.',
      mitigationPlan: 'Simplified architecture using native cloud anti-fraud services, reducing implementation time and cost.',
    },
    {
      projectId: 'MA01',
      status: 'Completed',
      calendarDeviation: '-1 week',
      budgetDeviation: '-$500',
      riskDetected: 'None',
      mitigationPlan: 'N/A',
    },
    {
      projectId: 'CC01',
      status: 'On Track',
      calendarDeviation: 'None',
      budgetDeviation: 'On Budget',
      riskDetected: 'Minor delay in receiving sensitive data examples from business units.',
      mitigationPlan: 'Conducted workshop to accelerate data classification; timeline not impacted.',
    },
  ],
  summary: {
    monitoring: [
      { metric: 'Overall Status', value: 'On Track with 1 At-Risk Project', notes: 'Proactive monitoring on GR01 is required.' },
      { metric: 'Total Budget Deviation', value: '+$6,000', notes: 'Primarily driven by resource needs for ISO 27001 certification.' },
      { metric: 'Projects with High Risk', value: '1 (GR01 - ISO 27001)', notes: 'Scope creep and resource issues detected.' },
      { metric: 'Completed Projects', value: '1 of 5', notes: 'MA01 completed ahead of schedule and under budget.' },
    ],
    decisionMaking: [
      {
        area: 'Resource Allocation',
        recommendation: 'Approve additional budget and resources for GR01 to mitigate calendar risk and ensure certification timeline.',
        impact: 'Prevents a 1-month delay in ISO 27001 certification, protecting business reputation and compliance status.',
      },
      {
        area: 'Project Prioritization',
        recommendation: 'Leverage early completion of MA01 to reassign key personnel to assist with CC01 policy definition phase.',
        impact: 'Accelerates DLP project, improving data protection for the Call Center ahead of schedule.',
      },
      {
        area: 'Cost Management',
        recommendation: 'Document cost savings from EC04 and apply lessons learned to future external projects.',
        impact: 'Improves future project quoting and financial management, creating a potential for 5% cost reduction on similar projects.',
      },
    ],
  },
  keyProjects: {
    'GR01': {
        title: 'ISO 27001 Certification (GR01)',
        description: 'The work plan for ISO 27001 certification (GR01) typically covers gap analysis, design of the Information Security Management System (ISMS), control implementation, training, internal audit, and management review, culminating in the certification audit (Stages 1 and 2).',
        timeline: '6 to 12 months',
        deliverables: ['Statement of Applicability (SoA)', 'Information Security Policy', 'ISMS documentation', 'Risk registers', 'Resolved non-conformities'],
        hours: '400 to 800',
        cost: 48000,
        type: 'Internal'
    },
    'OP02': {
        title: 'Google SecOps Integration (OP02)',
        description: "The work plan for the Google SecOps Integration (OP02), a project focused on enhancing the detection, investigation, and response to cybersecurity threats using Google's cloud-native platform, is expected to span 2-3 weeks.",
        timeline: '2-3 weeks',
        deliverables: ['Integration design document', 'Configuration and testing of the connection', 'Data and alert validation report', 'Training sessions'],
        hours: '80',
        cost: 4800,
        type: 'External'
    },
    'EC04': {
        title: 'Anti-Fraud Program (EC04)',
        description: 'The work plan will include an initial phase of auditing and analyzing existing vulnerabilities (Week 1), followed by the proposal and design of anti-fraud solutions (Week 2), implementation and testing (Weeks 3-4), and finally team training and documentation delivery (Week 5).',
        timeline: '5 weeks',
        deliverables: ['Fraud Audit Report', 'Solutions Design Document', 'Implemented Anti-Fraud System and Final Documentation'],
        hours: '200',
        cost: 12000,
        type: 'External'
    },
    'MA01': {
        title: 'SAST/DAST in Mobile CI/CD (MA01)',
        description: 'The work plan for the integration of SAST/DAST in a Mobile CI/CD pipeline (MA01) includes four main phases: Analysis and Planning, Integration, Testing and Validation, and Documentation and Delivery.',
        timeline: '4 weeks',
        deliverables: ['Functional Mobile CI/CD pipeline with automated scans', 'Initial vulnerability report', 'Technical documentation'],
        hours: '80',
        cost: 4800,
        type: 'Internal'
    },
    'CC01': {
        title: 'DLP for Sensitive Data (CC01)',
        description: "The Work Plan for DLP for Sensitive Data (CC01) focuses on implementing Data Loss Prevention, covering phases such as stakeholder identification, description of sensitive information categories, objective setting, and the development of a detailed implementation plan.",
        timeline: '4 weeks',
        deliverables: ['DLP Strategy Document', 'DLP Policy Design (configured and tested)', 'Testing Report', 'User Training Plan'],
        hours: '80',
        cost: 4800,
        type: 'Internal'
    }
  }
};

export const businessSecurityPlanData = {
    businessObjectives,
    alignmentData,
    projectStatusData,
};