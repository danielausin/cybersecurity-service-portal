export const complianceData = {
  overallScore: 92,
  targetScore: 95,
  trendData: [
    { month: 'Jan', value: 80 }, { month: 'Feb', value: 80 }, { month: 'Mar', value: 85 },
    { month: 'Apr', value: 90 }, { month: 'May', value: 90 }, { month: 'Jun', value: 92 }
  ],
  projectionData: [
      { month: 'Jun \'24', score: 92, target: 95 },
      { month: 'Jul \'24', score: 92.5, target: 95 },
      { month: 'Aug \'24', score: 93, target: 95 },
      { month: 'Sep \'24', score: 94, target: 95 },
      { month: 'Oct \'24', score: 94.5, target: 95 },
      { month: 'Nov \'24', score: 95, target: 95 },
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
    'GR04': {
        title: 'Crisis Simulation (BCP/DR) (GR04)',
        description: 'The work plan for this type of simulation would include the planning, design, and execution of a scenario-based crisis exercise (e.g., natural disaster or cyber attack) to test an organization\'s Business Continuity (BCP) and Disaster Recovery (DR) plans.',
        timeline: 'Several weeks',
        deliverables: ['Exercise report with findings', 'Lessons learned', 'Remediation action plan'],
        hours: '40',
        cost: 2400,
        type: 'Internal'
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
              projectId: 'GR01',
              status: 'At Risk',
              calendarDeviation: '+2 weeks',
              budgetDeviation: '+$8,000',
              riskDetected: 'Resource constraints; scope creep identified in ISMS design phase.',
              mitigationPlan: 'Allocate additional senior consultant for 40 hours; formal change request process initiated for scope changes.',
          },
          {
              projectId: 'GR04',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Scheduling conflicts with key stakeholders for the simulation.',
              mitigationPlan: 'Pre-booked tentative slots and sent out a poll to confirm final date.',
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
              { metric: 'Overall Status', value: 'On Track with 1 At-Risk Project', notes: 'Proactive monitoring on GR01 is required.' },
              { metric: 'Total Budget Deviation', value: '+$8,000', notes: 'Primarily driven by resource needs for ISO 27001 certification.' },
              { metric: 'Projects with High Risk', value: '1 (GR01 - ISO 27001)', notes: 'Scope creep and resource issues detected.' },
              { metric: 'Projects On Track', value: '2 of 3', notes: 'GR04 and CC01 are proceeding as planned.' },
          ],
          decisionMaking: [
              {
                  area: 'Resource Allocation (GR01)',
                  recommendation: 'Approve additional budget and resources for GR01 to mitigate calendar risk and ensure certification timeline.',
                  impact: 'Prevents a 1-month delay in ISO 27001 certification, protecting business reputation and compliance status.',
              },
              {
                  area: 'Stakeholder Engagement (GR04)',
                  recommendation: 'Executive sponsor to send a communication emphasizing the importance of the BCP/DR drill to secure stakeholder attendance.',
                  impact: 'Ensures the crisis simulation is effective by having the right decision-makers present.',
              },
          ],
      }
  }
};