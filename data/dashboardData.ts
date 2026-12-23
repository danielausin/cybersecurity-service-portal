import { DashboardKpi } from '../types';

export const strategicCisoKpis: DashboardKpi[] = [
  {
    title: 'Business & Security Plan Alignment',
    metric: '% of security projects linked to corporate objectives.',
    value: '85%',
    description: 'Measures how well the security project portfolio supports major corporate goals (e.g., cloud migration, M&A).',
    trendData: [
      { month: 'Jan', value: 70 }, { month: 'Feb', value: 72 }, { month: 'Mar', value: 78 },
      { month: 'Apr', value: 80 }, { month: 'May', value: 82 }, { month: 'Jun', value: 85 }
    ],
    relatedProjects: ['GR01', 'OP02', 'EC04', 'MA01', 'CC01']
  },
  {
    title: 'Executive/Board Cybersecurity Literacy',
    metric: 'Engagement and understanding score.',
    value: '7.8/10',
    description: 'Score based on frequency of security discussions at board level, understanding of top risks, and formal strategy approval.',
    trendData: [
      { month: 'Jan', value: 6.5 }, { month: 'Feb', value: 6.8 }, { month: 'Mar', value: 7.0 },
      { month: 'Apr', value: 7.2 }, { month: 'May', value: 7.5 }, { month: 'Jun', value: 7.8 }
    ],
    relatedProjects: ['GR03']
  },
  {
    title: 'Regulatory & Compliance Attestation',
    metric: 'Status of key framework compliance.',
    value: '92%',
    description: 'ISO 27001:2022 (Certified), TLPT (Passed), NIST CSF V2 (Implementing), GDPR (Compliant), ISO 22301 (In Progress).',
    trendData: [
      { month: 'Jan', value: 80 }, { month: 'Feb', value: 80 }, { month: 'Mar', value: 85 },
      { month: 'Apr', value: 90 }, { month: 'May', value: 90 }, { month: 'Jun', value: 92 }
    ],
    relatedProjects: ['GR01', 'GR04', 'CC01']
  },
  {
    title: 'Business Risk Exposure Reduction',
    metric: '% decrease in quantified high-priority business risks.',
    value: '11.14%',
    description: 'Tracks reduction in monetized business risks (e.g., data loss, fraud) quarter-over-quarter.',
    trendData: [
        { month: 'Jan', value: 2 }, { month: 'Feb', value: 3.5 }, { month: 'Mar', value: 5.7 },
        { month: 'Apr', value: 7.5 }, { month: 'May', value: 9.3 }, { month: 'Jun', value: 11.14 }
    ],
    relatedProjects: ['OP03', 'OP04', 'EC02', 'MA03', 'CC01']
  },
  {
    title: 'Security Investment ROI',
    metric: 'Return on security investment.',
    value: '152%',
    description: 'Formula: (Value of Risk Avoided - Cost of Investment) / Cost of Investment. Demonstrates strategic value.',
     trendData: [
        { month: 'Jan', value: 110 }, { month: 'Feb', value: 115 }, { month: 'Mar', value: 125 },
        { month: 'Apr', value: 135 }, { month: 'May', value: 142 }, { month: 'Jun', value: 152 }
    ],
    relatedProjects: ['OP02', 'EC04', 'MA03']
  },
  {
    title: 'Mean Time to Recover (MTTR)',
    metric: 'Average time to recover from an incident.',
    value: '18 hours',
    description: 'Average time from initial detection to full operational recovery. A key indicator of business resilience.',
     trendData: [
        { month: 'Jan', value: 28 }, { month: 'Feb', value: 26 }, { month: 'Mar', value: 25 },
        { month: 'Apr', value: 22 }, { month: 'May', value: 20 }, { month: 'Jun', value: 18 }
    ],
    relatedProjects: ['OP01', 'GR04', 'OP02']
  },
  {
    title: 'Critical Asset Control Coverage',
    metric: '% of critical assets meeting the security baseline.',
    value: '88%',
    description: 'Ensures top business assets are protected by required controls (MFA, encryption, monitoring).',
    trendData: [
        { month: 'Jan', value: 75 }, { month: 'Feb', value: 78 }, { month: 'Mar', value: 80 },
        { month: 'Apr', value: 82 }, { month: 'May', value: 85 }, { month: 'Jun', value: 88 }
    ],
    relatedProjects: ['OP03', 'OP04', 'EC02', 'CC04', 'MA02']
  },
  {
    title: 'Strategic Regulatory Non-Conformities',
    metric: '# of open high/critical non-conformities.',
    value: '3',
    description: 'Tracks open non-conformities from internal/external audits against key regulations.',
    trendData: [
        { month: 'Jan', value: 10 }, { month: 'Feb', value: 8 }, { month: 'Mar', value: 7 },
        { month: 'Apr', value: 5 }, { month: 'May', value: 4 }, { month: 'Jun', value: 3 }
    ],
    relatedProjects: ['GR01', 'GR02']
  },
];

export const technicalCisoKpis: DashboardKpi[] = [
  {
    title: 'Regulatory Compliance Gap',
    metric: 'Gap between requirements and asset/process status.',
    value: '8%',
    description: 'Current compliance gap for ISO 27001, GDPR, NIS2, NIST CSF v2.',
     trendData: [
        { month: 'Jan', value: 20 }, { month: 'Feb', value: 18 }, { month: 'Mar', value: 15 },
        { month: 'Apr', value: 12 }, { month: 'May', value: 10 }, { month: 'Jun', value: 8 }
    ],
    relatedProjects: ['GR01', 'CC01', 'EC02']
  },
  {
    title: 'Audits Without Critical Findings',
    metric: 'Number of audits passed without critical failures.',
    value: '5/5',
    description: 'Monitors real-time asset status to prevent critical failures in internal and external audits.',
     trendData: [
        { month: 'Jan', value: 1 }, { month: 'Feb', value: 2 }, { month: 'Mar', value: 3 },
        { month: 'Apr', value: 4 }, { month: 'May', value: 4 }, { month: 'Jun', value: 5 }
    ],
    relatedProjects: ['GR02', 'EC03']
  },
  {
    title: 'Critical Vulnerabilities Patched (SLA)',
    metric: '% of critical vulnerabilities corrected within 7 days.',
    value: '96%',
    description: 'Average time to patch critical vulnerabilities from discovery or publication.',
     trendData: [
        { month: 'Jan', value: 85 }, { month: 'Feb', value: 88 }, { month: 'Mar', value: 90 },
        { month: 'Apr', value: 92 }, { month: 'May', value: 95 }, { month: 'Jun', value: 96 }
    ],
    relatedProjects: ['OP01', 'EC02']
  },
  {
    title: 'SOC Performance (MTTR)',
    metric: 'Mean Time to Respond.',
    value: '45 min',
    description: 'MTTA: 8m, MTTIR: 15m, MTTN: 30m. Incidents contained this month: 24.',
     trendData: [
        { month: 'Jan', value: 65 }, { month: 'Feb', value: 60 }, { month: 'Mar', value: 55 },
        { month: 'Apr', value: 50 }, { month: 'May', value: 48 }, { month: 'Jun', value: 45 }
    ],
    relatedProjects: ['OP01', 'OP02']
  },
  {
    title: 'Security Tool Coverage (EDR)',
    metric: '% of endpoints/servers covered by EDR.',
    value: '98%',
    description: '(Assets Covered by EDR / Total Required Assets) * 100.',
    trendData: [
        { month: 'Jan', value: 92 }, { month: 'Feb', value: 94 }, { month: 'Mar', value: 95 },
        { month: 'Apr', value: 96 }, { month: 'May', value: 97 }, { month: 'Jun', value: 98 }
    ],
    relatedProjects: ['CC01']
  },
  {
    title: 'Compromise Prevention Rate',
    metric: 'Effectiveness of preventative controls (WAF, EDR).',
    value: '99.8%',
    description: '(Threats Prevented / Total Threats Attempted) * 100.',
     trendData: [
        { month: 'Jan', value: 99.1 }, { month: 'Feb', value: 99.3 }, { month: 'Mar', value: 99.5 },
        { month: 'Apr', value: 99.6 }, { month: 'May', value: 99.7 }, { month: 'Jun', value: 99.8 }
    ],
    relatedProjects: ['EC01', 'MA03']
  },
  {
    title: 'Configuration Drift Rate',
    metric: '% of systems non-compliant with security baselines.',
    value: '4%',
    description: 'Frequency of deviation from established CIS Benchmarks and organizational standards.',
     trendData: [
        { month: 'Jan', value: 15 }, { month: 'Feb', value: 12 }, { month: 'Mar', value: 10 },
        { month: 'Apr', value: 8 }, { month: 'May', value: 6 }, { month: 'Jun', value: 4 }
    ],
    relatedProjects: ['EC02', 'OP03']
  },
  {
    title: 'IAM Health: Privileged MFA Adoption',
    metric: '% of privileged users with MFA enabled.',
    value: '99%',
    description: 'Tracks Multi-Factor Authentication hygiene for high-risk accounts.',
     trendData: [
        { month: 'Jan', value: 80 }, { month: 'Feb', value: 85 }, { month: 'Mar', value: 90 },
        { month: 'Apr', value: 95 }, { month: 'May', value: 98 }, { month: 'Jun', value: 99 }
    ],
    relatedProjects: ['MA02', 'OP04']
  },
];

export const securityComplianceLeadKpis: DashboardKpi[] = [
  {
    title: 'Compliance Audit Success Rate',
    metric: '% of audits passed without major findings.',
    value: '100%',
    description: '(Number of Successful Audits / Total Audits Completed) * 100. Covers ISO 27001, SOC 2, GDPR.',
    trendData: [
        { month: 'Jan', value: 80 }, { month: 'Feb', value: 85 }, { month: 'Mar', value: 90 },
        { month: 'Apr', value: 90 }, { month: 'May', value: 100 }, { month: 'Jun', value: 100 }
    ],
    relatedProjects: ['GR01', 'GR02']
  },
  {
    title: 'Time to Remediate Audit Findings',
    metric: 'Average time to close non-compliance findings.',
    value: '14 days',
    description: 'Measures agility of the remediation process for findings from all internal/external audits.',
    trendData: [
        { month: 'Jan', value: 45 }, { month: 'Feb', value: 38 }, { month: 'Mar', value: 30 },
        { month: 'Apr', value: 25 }, { month: 'May', value: 18 }, { month: 'Jun', value: 14 }
    ],
    relatedProjects: ['OP01']
  },
  {
    title: 'Policy Exception Rate',
    metric: '% of assets/systems with formal policy exceptions.',
    value: '2.5%',
    description: 'Tracks approved exceptions to security policies. A low rate indicates practical and well-integrated policies.',
     trendData: [
        { month: 'Jan', value: 5 }, { month: 'Feb', value: 4.5 }, { month: 'Mar', value: 4 },
        { month: 'Apr', value: 3.5 }, { month: 'May', value: 3 }, { month: 'Jun', value: 2.5 }
    ],
    relatedProjects: ['CC03']
  },
  {
    title: 'Security Awareness Training Completion',
    metric: '% of employees completing mandatory training.',
    value: '98%',
    description: 'Measures the health of the "human firewall" through timely training completion.',
    trendData: [
        { month: 'Jan', value: 90 }, { month: 'Feb', value: 92 }, { month: 'Mar', value: 94 },
        { month: 'Apr', value: 95 }, { month: 'May', value: 97 }, { month: 'Jun', value: 98 }
    ],
    relatedProjects: ['GR01']
  },
  {
    title: 'Security Policies Reviewed & Maintained',
    metric: '% of policies reviewed and approved on schedule.',
    value: '95%',
    description: 'Tracks the health and relevance of governance documentation, ensuring policies are up-to-date.',
    trendData: [
        { month: 'Jan', value: 70 }, { month: 'Feb', value: 75 }, { month: 'Mar', value: 85 },
        { month: 'Apr', value: 90 }, { month: 'May', value: 92 }, { month: 'Jun', value: 95 }
    ],
    relatedProjects: ['GR01']
  },
  {
    title: 'Risk Register Health',
    metric: '% of High/Critical risks with mitigation plans.',
    value: '92%',
    description: 'Effectiveness of the GRC process in managing the risk lifecycle.',
    trendData: [
        { month: 'Jan', value: 75 }, { month: 'Feb', value: 80 }, { month: 'Mar', value: 82 },
        { month: 'Apr', value: 86 }, { month: 'May', value: 90 }, { month: 'Jun', value: 92 }
    ],
    relatedProjects: ['GR03', 'GR02', 'EC01', 'MA01', 'CC01']
  },
  {
    title: 'Vendor Security Compliance Score',
    metric: 'Average security score across critical vendors.',
    value: '88/100',
    description: 'Reflects governance of supply chain risk through vendor assessments and monitoring.',
     trendData: [
        { month: 'Jan', value: 78 }, { month: 'Feb', value: 80 }, { month: 'Mar', value: 82 },
        { month: 'Apr', value: 85 }, { month: 'May', value: 86 }, { month: 'Jun', value: 88 }
    ],
    relatedProjects: ['GR02']
  },
];
