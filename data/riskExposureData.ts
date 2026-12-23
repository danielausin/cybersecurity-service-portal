export const riskExposureData = {
  overallScore: 11.14,
  targetScore: 15,
  trendData: [
    { month: 'Jan', value: 2 }, { month: 'Feb', value: 3.5 }, { month: 'Mar', value: 5.7 },
    { month: 'Apr', value: 7.5 }, { month: 'May', value: 9.3 }, { month: 'Jun', value: 11.14 }
  ],
  projectionData: [
      { month: 'Jun \'24', score: 11.14, target: 15 },
      { month: 'Jul \'24', score: 11.8, target: 15 },
      { month: 'Aug \'24', score: 12.5, target: 15 },
      { month: 'Sep \'24', score: 13.5, target: 15 },
      { month: 'Oct \'24', score: 14.2, target: 15 },
      { month: 'Nov \'24', score: 14.8, target: 15 },
      { month: 'Dec \'24', score: 15, target: 15 },
  ],
  keyProjects: {
    'OP03': {
        title: 'Microsegmentation (OP03)',
        description: 'Microsegmentation (OP03) is a security initiative focused on dividing the network into smaller, isolated segments to limit lateral movement in the event of a breach. The work plan includes design, implementation, and testing phases.',
        timeline: '12 weeks (3 months)',
        deliverables: ['Microsegmentation architecture design', 'Implemented and enforced security policies', 'Validation report with effectiveness testing'],
        hours: '200',
        cost: 12000,
        type: 'External'
    },
    'OP04': {
        title: 'PAM (Privileged Access Mgt.) (OP04)',
        description: 'The work plan for the Privileged Access Management (PAM) (OP04) project focuses on four main phases: Planning and Discovery, Design and Implementation, Integration and Rollout, and Monitoring and Closure.',
        timeline: '10 weeks',
        deliverables: ['Privileged Account Discovery Report', 'PAM Architecture Design Document', 'Production Deployed PAM Solution', 'Privileged Access Policies', 'Project Closure Report'],
        hours: '600',
        cost: 36000,
        type: 'External'
    },
    'EC02': {
        title: 'Database Hardening (EC02)',
        description: 'The work plan for Database Hardening (EC02) involves auditing, configuring, and applying security best practices such as the principle of least privilege, strong password policies, patch management, and data encryption.',
        timeline: '1 week (40 hours)',
        deliverables: ['Security Audit Report', 'Detailed Remediation Plan', 'Database Security Configuration Document'],
        hours: '40',
        cost: 2400,
        type: 'Internal'
    },
    'MA03': {
        title: 'Runtime Application Self-Protection (RASP) (MA03)',
        description: 'The work plan for Runtime Application Self-Protection (RASP) (MA03) focuses on the implementation and configuration of a RASP solution, including requirements analysis, tool selection, integration, and thorough testing.',
        timeline: '3 weeks (15 working days)',
        deliverables: ['Application analysis report', 'Implemented and configured RASP software', 'Integration documentation', 'Test plan', 'Final results report'],
        hours: '120',
        cost: 7200,
        type: 'External'
    },
    'CC01': {
        title: 'DLP for Sensitive Data (CC01)',
        description: 'The Work Plan for DLP for Sensitive Data (CC01) focuses on implementing Data Loss Prevention, covering phases such as stakeholder identification, description of sensitive information categories, objective setting, and the development of a detailed implementation plan.',
        timeline: '4 weeks',
        deliverables: ['DLP Strategy Document', 'DLP Policy Design (configured and tested)', 'Testing Report', 'User Training Plan'],
        hours: '80',
        cost: 4800,
        type: 'Internal'
    }
  },
  projectStatusData: {
      statuses: [
          {
              projectId: 'OP03',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Awaiting firewall change window for policy enforcement in test environment.',
              mitigationPlan: 'Coordinating with network team; preliminary policies built in parallel.',
          },
          {
              projectId: 'OP04',
              status: 'At Risk',
              calendarDeviation: '+1 week',
              budgetDeviation: '+$5,400',
              riskDetected: 'Discovery phase identified 25% more privileged accounts than initially estimated.',
              mitigationPlan: 'Additional resources approved for accelerated onboarding; scope for non-critical accounts moved to Phase 2.',
          },
          {
              projectId: 'EC02',
              status: 'Completed',
              calendarDeviation: '-2 days',
              budgetDeviation: '-$300',
              riskDetected: 'N/A',
              mitigationPlan: 'N/A',
          },
          {
              projectId: 'MA03',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Initial RASP agent caused minor performance degradation in staging.',
              mitigationPlan: 'Worked with vendor to apply tuning profile; performance now within acceptable limits.',
          },
          {
              projectId: 'CC01',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Minor delay in receiving sensitive data examples from business units.',
              mitigationPlan: 'Conducted workshop to accelerate data classification; timeline not impacted.',
          }
      ],
      summary: {
          monitoring: [
              { metric: 'Overall Status', value: 'Largely On Track with 1 At-Risk Project', notes: 'Close monitoring of PAM project (OP04) is essential.' },
              { metric: 'Total Budget Deviation', value: '+$5,100', notes: 'Driven by scope expansion in the PAM project.' },
              { metric: 'Projects with High Risk', value: '1 (OP04 - PAM)', notes: 'Scope and resource challenges are being managed.' },
              { metric: 'Completed Projects', value: '1 of 5', notes: 'Database Hardening (EC02) was completed early and under budget.' },
          ],
          decisionMaking: [
              {
                  area: 'Resource Management (OP04)',
                  recommendation: 'Formalize Phase 2 for the remaining PAM accounts to ensure budget and timeline clarity for future planning.',
                  impact: 'Provides clear expectations to stakeholders and allows the current phase to complete successfully without further delays.',
              },
              {
                  area: 'Knowledge Transfer',
                  recommendation: 'Document the RASP performance tuning process (MA03) as a best practice for future agent-based security deployments.',
                  impact: 'Reduces implementation time and risk for future projects like endpoint security or CASB agents.',
              },
          ],
      }
  }
};