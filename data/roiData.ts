export const roiData = {
  overallScore: 152,
  targetScore: 175,
  trendData: [
    { month: 'Jan', value: 110 }, { month: 'Feb', value: 115 }, { month: 'Mar', value: 125 },
    { month: 'Apr', value: 135 }, { month: 'May', value: 142 }, { month: 'Jun', value: 152 }
  ],
  projectionData: [
      { month: 'Jun \'24', score: 152, target: 175 },
      { month: 'Jul \'24', score: 155, target: 175 },
      { month: 'Aug \'24', score: 160, target: 175 },
      { month: 'Sep \'24', score: 165, target: 175 },
      { month: 'Oct \'24', score: 170, target: 175 },
      { month: 'Nov \'24', score: 175, target: 175 },
  ],
  keyProjects: {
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
    'MA03': {
        title: 'Runtime Application Self-Protection (RASP) (MA03)',
        description: 'The work plan for Runtime Application Self-Protection (RASP) (MA03) focuses on the implementation and configuration of a RASP solution, including requirements analysis, tool selection, integration, and thorough testing.',
        timeline: '3 weeks',
        deliverables: ['Application analysis report', 'Implemented and configured RASP software', 'Integration documentation', 'Test plan', 'Final results report'],
        hours: '120',
        cost: 7200,
        type: 'External'
    }
  },
  projectStatusData: {
      statuses: [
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
              status: 'At Risk',
              calendarDeviation: '+1 week',
              budgetDeviation: '+$1,800',
              riskDetected: 'Delay in receiving historical transaction data for fraud model training.',
              mitigationPlan: 'Escalated to business data owner; allocated additional analyst hours to process data once received.',
          },
          {
              projectId: 'MA03',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Initial RASP agent caused minor performance degradation in staging.',
              mitigationPlan: 'Worked with vendor to apply tuning profile; performance now within acceptable limits.',
          }
      ],
      summary: {
          monitoring: [
              { metric: 'Overall Status', value: 'Largely On Track with 1 At-Risk Project', notes: 'Anti-Fraud program (EC04) requires close supervision.' },
              { metric: 'Total Budget Deviation', value: '+$1,800', notes: 'Driven by resource needs for the Anti-Fraud Program data analysis.' },
              { metric: 'Projects with High Risk', value: '1 (EC04 - Anti-Fraud)', notes: 'Data dependency is impacting timeline and budget.' },
          ],
          decisionMaking: [
              {
                  area: 'Data Governance (EC04)',
                  recommendation: 'Executive sponsor to facilitate an urgent meeting with the business data owner to unblock data access.',
                  impact: 'Prevents further delays and cost overruns on a critical revenue-protection project.',
              },
              {
                  area: 'Project Synergy',
                  recommendation: 'Ensure findings from the Anti-Fraud audit (EC04) are fed into the RASP (MA03) policy configuration.',
                  impact: 'Strengthens application-level fraud detection by combining network-level insights with runtime protection.',
              },
          ],
      }
  }
};