export const nonConformitiesData = {
  overallScore: 3,
  targetScore: 0,
  trendData: [
    { month: 'Jan', value: 10 }, { month: 'Feb', value: 8 }, { month: 'Mar', value: 7 },
    { month: 'Apr', value: 5 }, { month: 'May', value: 4 }, { month: 'Jun', value: 3 }
  ],
  projectionData: [
      { month: 'Jun \'24', score: 3, target: 0 },
      { month: 'Jul \'24', score: 2.5, target: 0 },
      { month: 'Aug \'24', score: 2, target: 0 },
      { month: 'Sep \'24', score: 1, target: 0 },
      { month: 'Oct \'24', score: 0, target: 0 },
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
    'GR02': {
        title: 'Formal TPRM Program (GR02)',
        description: 'The Work Plan for the Formal Third-Party Risk Management (TPRM) Program (GR02) would focus on establishing a robust governance structure, defining clear policies and procedures, and implementing a risk management tool.',
        timeline: '12 to 16 weeks',
        deliverables: ['TPRM Governance Framework', 'TPRM Policies and Procedures Manual', 'Risk Assessment and Due Diligence Matrix', 'Final Program Implementation Report'],
        hours: '300 to 400',
        cost: 24000,
        type: 'External'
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
              projectId: 'GR02',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Initial vendor assessment questionnaire has a low response rate.',
              mitigationPlan: 'GRC lead is conducting follow-up calls with high-risk vendors; communication plan has been escalated.',
          }
      ],
      summary: {
          monitoring: [
              { metric: 'Overall Status', value: 'On Track with 1 At-Risk Project', notes: 'Proactive monitoring on GR01 is required.' },
              { metric: 'Total Budget Deviation', value: '+$8,000', notes: 'Primarily driven by resource needs for ISO 27001 certification.' },
              { metric: 'Projects with High Risk', value: '1 (GR01 - ISO 27001)', notes: 'Scope creep and resource issues detected.' },
          ],
          decisionMaking: [
              {
                  area: 'Resource Allocation (GR01)',
                  recommendation: 'Approve additional budget and resources for GR01 to mitigate calendar risk and ensure certification timeline.',
                  impact: 'Prevents a 1-month delay in ISO 27001 certification, protecting business reputation and compliance status.',
              },
              {
                  area: 'Vendor Management (GR02)',
                  recommendation: 'Empower the GRC lead to enforce compliance with vendor security assessments as part of the procurement process.',
                  impact: 'Strengthens the supply chain security posture and ensures the TPRM program is effective from the start.',
              },
          ],
      }
  }
};