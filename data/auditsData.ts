export const auditsData = {
  overallScore: "5/5",
  targetScore: "5/5",
  trendData: [
    { month: 'Jan', value: 1 }, { month: 'Feb', value: 2 }, { month: 'Mar', value: 3 },
    { month: 'Apr', value: 4 }, { month: 'May', value: 4 }, { month: 'Jun', value: 5 }
  ],
  projectionData: [
      { month: 'Jun \'24', score: 5, target: 5 },
      { month: 'Jul \'24', score: 5, target: 5 },
      { month: 'Aug \'24', score: 5, target: 5 },
      { month: 'Sep \'24', score: 5, target: 5 },
  ],
  keyProjects: {
    'GR02': {
        title: 'Formal TPRM Program (GR02)',
        description: 'The Work Plan for the Formal Third-Party Risk Management (TPRM) Program (GR02) would focus on establishing a robust governance structure, defining clear policies and procedures, and implementing a risk management tool. Key deliverables will include a TPRM Governance Framework, the TPRM Policies and Procedures Manual, a Risk Assessment and Due Diligence Matrix, and a Final Program Implementation Report.',
        timeline: '12 to 16 weeks',
        deliverables: ['TPRM Governance Framework', 'TPRM Policies and Procedures Manual', 'Risk Assessment & Due Diligence Matrix', 'Final Program Implementation Report'],
        hours: '300 to 400',
        cost: 24000,
        type: 'External'
    },
    'EC03': {
        title: 'API Penetration Testing (EC03)',
        description: 'The work plan for the API Penetration Testing (EC03) focuses on evaluating the security of the Application Programming Interface (API), starting with information gathering and attack surface analysis. This is followed by the active testing phase, which includes authentication, authorization, input validation, resource limit, and business logic testing.',
        timeline: '1 week (40 hours)',
        deliverables: ['Detailed Technical Report with vulnerabilities', 'Executive Summary of findings'],
        hours: '40',
        cost: 2400,
        type: 'External'
    }
  },
  projectStatusData: {
      statuses: [
          {
              projectId: 'GR02',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Initial vendor assessment questionnaire has a low response rate.',
              mitigationPlan: 'GRC lead is conducting follow-up calls with high-risk vendors; communication plan has been escalated.',
          },
          {
              projectId: 'EC03',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Scheduling conflicts for key API developers needed for testing support.',
              mitigationPlan: 'Testing windows have been scheduled during non-peak development hours to ensure availability.',
          }
      ],
      summary: {
          monitoring: [
              { metric: 'Overall Status', value: 'On Track', notes: 'All related projects are proceeding without significant issues.' },
              { metric: 'Total Budget Deviation', value: 'On Budget', notes: 'No cost overruns reported.' },
              { metric: 'Projects with High Risk', value: '0', notes: 'Identified risks are low and being actively managed.' },
          ],
          decisionMaking: [
              {
                  area: 'Vendor Management (GR02)',
                  recommendation: 'Empower the GRC lead to enforce compliance with vendor security assessments as part of the procurement process.',
                  impact: 'Strengthens the supply chain security posture and ensures the TPRM program is effective from the start, preventing future audit findings.',
              },
               {
                  area: 'Resource Planning (EC03)',
                  recommendation: 'Formalize the process for scheduling security testing to minimize disruption to development sprints.',
                  impact: 'Ensures that regular, crucial penetration tests can be conducted without impacting development velocity, leading to more secure releases and fewer audit findings.',
              },
          ],
      }
  }
};