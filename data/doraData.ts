import { DoraKpiData, IctRiskReview, TrendPoint, VulnerabilityRemediation } from '../types';
import { threatIntelligenceData } from './threatIntelligenceData';
import { vulnerabilityData } from './vulnerabilityData';

// 1. ICT Risk Management
export const ictRiskManagementTrend: TrendPoint[] = [
    { month: 'Jan 2025', "Risk Assessment Coverage (%)": 95.56, "Risk Reviews Conducted": 1, "Vulnerabilities Remediated": 80 },
    { month: 'Feb 2025', "Risk Assessment Coverage (%)": 86.44, "Risk Reviews Conducted": 0, "Vulnerabilities Remediated": 23 },
    { month: 'Mar 2025', "Risk Assessment Coverage (%)": 88.36, "Risk Reviews Conducted": 0, "Vulnerabilities Remediated": 65 },
    { month: 'Apr 2025', "Risk Assessment Coverage (%)": 90.04, "Risk Reviews Conducted": 1, "Vulnerabilities Remediated": 50 },
    { month: 'May 2025', "Risk Assessment Coverage (%)": 95.63, "Risk Reviews Conducted": 0, "Vulnerabilities Remediated": 63 },
    { month: 'Jun 2025', "Risk Assessment Coverage (%)": 85.2, "Risk Reviews Conducted": 0, "Vulnerabilities Remediated": 35 },
    { month: 'Jul 2025', "Risk Assessment Coverage (%)": 88.52, "Risk Reviews Conducted": 1, "Vulnerabilities Remediated": 38 },
    { month: 'Aug 2025', "Risk Assessment Coverage (%)": 96.62, "Risk Reviews Conducted": 0, "Vulnerabilities Remediated": 55 },
    { month: 'Sep 2025', "Risk Assessment Coverage (%)": 96.65, "Risk Reviews Conducted": 0, "Vulnerabilities Remediated": 78 },
    { month: 'Oct 2025', "Risk Assessment Coverage (%)": 97.14, "Risk Reviews Conducted": 1, "Vulnerabilities Remediated": 46 },
    { month: 'Nov 2025', "Risk Assessment Coverage (%)": 89.19, "Risk Reviews Conducted": 0, "Vulnerabilities Remediated": 42 },
    { month: 'Dec 2025', "Risk Assessment Coverage (%)": 95.05, "Risk Reviews Conducted": 0, "Vulnerabilities Remediated": 61 }
];

// 2. Incident Reporting
export const incidentReportingTrend: TrendPoint[] = [
    { month: 'Jan 2025', "MTTD (hrs)": 2.03, "MTTR (hrs)": 10.55, "% Reported On Time": 87.77 },
    { month: 'Feb 2025', "MTTD (hrs)": 3.74, "MTTR (hrs)": 5.61, "% Reported On Time": 87.85 },
    { month: 'Mar 2025', "MTTD (hrs)": 6.86, "MTTR (hrs)": 16.55, "% Reported On Time": 95.89 },
    { month: 'Apr 2025', "MTTD (hrs)": 8.88, "MTTR (hrs)": 8.77, "% Reported On Time": 99.86 },
    { month: 'May 2025', "MTTD (hrs)": 11.24, "MTTR (hrs)": 6.09, "% Reported On Time": 87.10 },
    { month: 'Jun 2025', "MTTD (hrs)": 9.45, "MTTR (hrs)": 5.48, "% Reported On Time": 95.84 },
    { month: 'Jul 2025', "MTTD (hrs)": 9.13, "MTTR (hrs)": 12.45, "% Reported On Time": 94.25 },
    { month: 'Aug 2025', "MTTD (hrs)": 3.69, "MTTR (hrs)": 9.14, "% Reported On Time": 87.40 },
    { month: 'Sep 2025', "MTTD (hrs)": 9.86, "MTTR (hrs)": 19.72, "% Reported On Time": 90.83 },
    { month: 'Oct 2025', "MTTD (hrs)": 10.34, "MTTR (hrs)": 19.16, "% Reported On Time": 95.87 },
    { month: 'Nov 2025', "MTTD (hrs)": 4.32, "MTTR (hrs)": 8.92, "% Reported On Time": 99.76 },
    { month: 'Dec 2025', "MTTD (hrs)": 7.33, "MTTR (hrs)": 12.90, "% Reported On Time": 91.28 }
];

// 3. Digital Operational Resilience Testing
export const resilienceTestingTrend: TrendPoint[] = [
    { month: 'Jan 2025', "TLPT Completion Rate (%)": 1.48, "Resilience Test Success Rate (%)": 91.94, "Critical Systems Tested (%)": 5.94 },
    { month: 'Feb 2025', "TLPT Completion Rate (%)": 2.12, "Resilience Test Success Rate (%)": 98.22, "Critical Systems Tested (%)": 11.31 },
    { month: 'Mar 2025', "TLPT Completion Rate (%)": 2.69, "Resilience Test Success Rate (%)": 90.35, "Critical Systems Tested (%)": 18.26 },
    { month: 'Apr 2025', "TLPT Completion Rate (%)": 3.80, "Resilience Test Success Rate (%)": 86.53, "Critical Systems Tested (%)": 23.95 },
    { month: 'May 2025', "TLPT Completion Rate (%)": 5.15, "Resilience Test Success Rate (%)": 87.26, "Critical Systems Tested (%)": 31.30 },
    { month: 'Jun 2025', "TLPT Completion Rate (%)": 5.92, "Resilience Test Success Rate (%)": 88.25, "Critical Systems Tested (%)": 36.67 },
    { month: 'Jul 2025', "TLPT Completion Rate (%)": 6.54, "Resilience Test Success Rate (%)": 94.24, "Critical Systems Tested (%)": 42.67 },
    { month: 'Aug 2025', "TLPT Completion Rate (%)": 7.14, "Resilience Test Success Rate (%)": 86.56, "Critical Systems Tested (%)": 52.66 },
    { month: 'Sep 2025', "TLPT Completion Rate (%)": 7.93, "Resilience Test Success Rate (%)": 95.16, "Critical Systems Tested (%)": 62.36 },
    { month: 'Oct 2025', "TLPT Completion Rate (%)": 9.41, "Resilience Test Success Rate (%)": 94.73, "Critical Systems Tested (%)": 71.25 },
    { month: 'Nov 2025', "TLPT Completion Rate (%)": 10.54, "Resilience Test Success Rate (%)": 85.67, "Critical Systems Tested (%)": 77.18 },
    { month: 'Dec 2025', "TLPT Completion Rate (%)": 11.74, "Resilience Test Success Rate (%)": 94.62, "Critical Systems Tested (%)": 83.98 }
];

// 4. Third-Party Risk Management
export const thirdPartyRiskTrend: TrendPoint[] = [
    { month: 'Jan 2025', "% Critical ICT Providers Assessed": 90.62, "# Subcontracting Arrangements Monitored": 31, "SLA Compliance Rate (%)": 90.23 },
    { month: 'Feb 2025', "% Critical ICT Providers Assessed": 99.26, "# Subcontracting Arrangements Monitored": 49, "SLA Compliance Rate (%)": 95.25 },
    { month: 'Mar 2025', "% Critical ICT Providers Assessed": 95.98, "# Subcontracting Arrangements Monitored": 25, "SLA Compliance Rate (%)": 94.00 },
    { month: 'Apr 2025', "% Critical ICT Providers Assessed": 93.98, "# Subcontracting Arrangements Monitored": 21, "SLA Compliance Rate (%)": 90.47 },
    { month: 'May 2025', "% Critical ICT Providers Assessed": 87.34, "# Subcontracting Arrangements Monitored": 47, "SLA Compliance Rate (%)": 99.74 },
    { month: 'Jun 2025', "% Critical ICT Providers Assessed": 87.34, "# Subcontracting Arrangements Monitored": 40, "SLA Compliance Rate (%)": 92.33 },
    { month: 'Jul 2025', "% Critical ICT Providers Assessed": 85.87, "# Subcontracting Arrangements Monitored": 20, "SLA Compliance Rate (%)": 90.91 },
    { month: 'Aug 2025', "% Critical ICT Providers Assessed": 97.99, "# Subcontracting Arrangements Monitored": 31, "SLA Compliance Rate (%)": 96.18 },
    { month: 'Sep 2025', "% Critical ICT Providers Assessed": 94.02, "# Subcontracting Arrangements Monitored": 45, "SLA Compliance Rate (%)": 93.82 },
    { month: 'Oct 2025', "% Critical ICT Providers Assessed": 95.62, "# Subcontracting Arrangements Monitored": 41, "SLA Compliance Rate (%)": 99.83 },
    { month: 'Nov 2025', "% Critical ICT Providers Assessed": 85.31, "# Subcontracting Arrangements Monitored": 48, "SLA Compliance Rate (%)": 94.67 },
    { month: 'Dec 2025', "% Critical ICT Providers Assessed": 99.55, "# Subcontracting Arrangements Monitored": 31, "SLA Compliance Rate (%)": 98.60 }
];

// 5. Threat Intelligence and Information Sharing
export const threatIntelSharingTrend: TrendPoint[] = [
    { month: 'Jan 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 21, "Integration Time (hrs)": 33.3 },
    { month: 'Feb 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 17, "Integration Time (hrs)": 28.8 },
    { month: 'Mar 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 12, "Integration Time (hrs)": 26.2 },
    { month: 'Apr 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 14, "Integration Time (hrs)": 26.7 },
    { month: 'May 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 9, "Integration Time (hrs)": 23.0 },
    { month: 'Jun 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 15, "Integration Time (hrs)": 21.1 },
    { month: 'Jul 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 16, "Integration Time (hrs)": 21.8 },
    { month: 'Aug 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 18, "Integration Time (hrs)": 28.0 },
    { month: 'Sep 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 8, "Integration Time (hrs)": 23.2 },
    { month: 'Oct 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 10, "Integration Time (hrs)": 18.3 },
    { month: 'Nov 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 18, "Integration Time (hrs)": 27.2 },
    { month: 'Dec 2025', "Participation in EU Networks": 1, "Threat Indicators Shared": 20, "Integration Time (hrs)": 25.9 }
];

// Mock data for ICT Risk Management detail page
export const ictRiskReviews: IctRiskReview[] = threatIntelligenceData.threatMaturity
    .flatMap(ttp => ttp.affectedSystems)
    .slice(0, 10)
    .map((system, index) => ({
        assetName: system.name,
        reviewDate: `2025-10-${15 - index}`, // Mock dates
        edr: system.edr,
        vm: system.vm,
        inventoried: system.inventoried,
        topCvss: parseFloat(vulnerabilityData.assetVulnerabilities.find(v => v.assetName === system.name)?.cvss || '0'),
        exposureScoring: system.exposureScoring,
        detectionMaturity: Math.round((threatIntelligenceData.ismsCriticalAssets.find(a => a.name === system.name)?.detectionRules.activated || 0) / (threatIntelligenceData.ismsCriticalAssets.find(a => a.name === system.name)?.detectionRules.available || 1) * 100),
    }));

export const vulnerabilityRemediations: VulnerabilityRemediation[] = vulnerabilityData.prioritizedHardeningPlan
    .slice(0, 15)
    .map((vuln, index) => {
        const isRemediated = index % 3 !== 0;
        const isOverdue = !isRemediated && index % 2 === 0;
        const reportedDate = new Date(`2025-09-${Math.floor(Math.random() * 30) + 1}`);
        let deadlineDate = new Date(reportedDate);
        if (vuln.priority === 'Critical') deadlineDate.setDate(reportedDate.getDate() + 1);
        if (vuln.priority === 'High') deadlineDate.setDate(reportedDate.getDate() + 3);
        if (vuln.priority === 'Medium') deadlineDate.setDate(reportedDate.getDate() + 7);
        
        let remediationDate: Date | undefined;
        if(isRemediated) {
            remediationDate = new Date(deadlineDate);
            remediationDate.setDate(remediationDate.getDate() - (index % 2)); // some remediated early
        }

        return {
            vulnerabilityCode: vuln.vulnerabilityCode,
            assetName: vuln.assetName,
            criticality: vuln.priority,
            reportedDate: reportedDate.toISOString().split('T')[0],
            remediationDeadline: deadlineDate.toISOString().split('T')[0],
            remediationDate: remediationDate?.toISOString().split('T')[0],
            status: isOverdue ? 'Overdue' : isRemediated ? 'Remediated' : 'Pending',
            associatedProject: 'OP01' // Mock project
        };
    });