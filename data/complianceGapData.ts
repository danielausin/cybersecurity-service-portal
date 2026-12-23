export const complianceGapData = {
  overallScore: 8,
  targetScore: 5,
  trendData: [
    { month: 'Jan', value: 20 }, { month: 'Feb', value: 18 }, { month: 'Mar', value: 15 },
    { month: 'Apr', value: 12 }, { month: 'May', value: 10 }, { month: 'Jun', value: 8 }
  ],
  projectionData: [
      { month: 'Jun \'24', score: 8, target: 5 },
      { month: 'Jul \'24', score: 7.5, target: 5 },
      { month: 'Aug \'24', score: 7, target: 5 },
      { month: 'Sep \'24', score: 6, target: 5 },
      { month: 'Oct \'24', score: 5.5, target: 5 },
      { month: 'Nov \'24', score: 5, target: 5 },
  ],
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
    'CC01': {
        title: 'DLP for Sensitive Data (CC01)',
        description: 'The Work Plan for DLP for Sensitive Data (CC01) focuses on implementing Data Loss Prevention, covering phases such as stakeholder identification, description of sensitive information categories, objective setting, and the development of a detailed implementation plan that includes policy configuration, simulation, and training.',
        timeline: '4 weeks',
        deliverables: ['DLP Strategy Document', 'DLP Policy Design (configured and tested)', 'Testing Report', 'User Training Plan'],
        hours: '80',
        cost: 4800,
        type: 'Internal'
    },
    'EC02': {
        title: 'Database Hardening (EC02)',
        description: 'The work plan for Database Hardening (EC02) involves auditing, configuring, and applying security best practices such as the principle of least privilege, strong password policies, patch management, data encryption, and network access restriction to mitigate vulnerabilities and protect sensitive data.',
        timeline: '1 week (40 hours)',
        deliverables: ['Security Audit Report', 'Detailed Remediation Plan', 'Database Security Configuration Document'],
        hours: '40',
        cost: 2400,
        type: 'Internal'
    }
  },
  projectStatusData: {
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
              projectId: 'CC01',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Minor delay in receiving sensitive data examples from business units.',
              mitigationPlan: 'Conducted workshop to accelerate data classification; timeline not impacted.',
          },
          {
              projectId: 'EC02',
              status: 'Completed',
              calendarDeviation: '-2 days',
              budgetDeviation: '-$300',
              riskDetected: 'N/A',
              mitigationPlan: 'N/A',
          }
      ],
      summary: {
          monitoring: [
              { metric: 'Overall Status', value: 'Largely On Track with 1 At-Risk Project', notes: 'ISO 27001 Certification (GR01) requires close supervision to maintain timeline.' },
              { metric: 'Total Budget Deviation', value: '+$7,700', notes: 'Driven by resource needs for the ISO 27001 project.' },
              { metric: 'Projects with High Risk', value: '1 (GR01 - ISO 27001)', notes: 'Scope and resource challenges are being actively managed.' },
          ],
          decisionMaking: [
              {
                  area: 'Resource Allocation (GR01)',
                  recommendation: 'Approve additional budget for GR01 to prevent delays that would impact the overall compliance gap reduction target.',
                  impact: 'Ensures the largest compliance project stays on track, directly impacting the KPI.',
              },
          ],
      }
  }
};