export const mttrData = {
  overallScore: 18,
  targetScore: 12,
  trendData: [
    { month: 'Jan', value: 28 }, { month: 'Feb', value: 26 }, { month: 'Mar', value: 25 },
    { month: 'Apr', value: 22 }, { month: 'May', value: 20 }, { month: 'Jun', value: 18 }
  ],
  projectionData: [
      { month: 'Jun \'24', score: 18, target: 12 },
      { month: 'Jul \'24', score: 17, target: 12 },
      { month: 'Aug \'24', score: 16, target: 12 },
      { month: 'Sep \'24', score: 14.5, target: 12 },
      { month: 'Oct \'24', score: 13, target: 12 },
      { month: 'Nov \'24', score: 12, target: 12 },
  ],
  keyProjects: {
    'OP01': {
        title: 'SIEM/SOAR Tuning (OP01)',
        description: 'Optimization of SIEM/SOAR rules, noise reduction, and automation of L1/L2 response to reduce Mean Time to Respond (MTTR) and Mean Time to Contain (MTTC).',
        timeline: '4 months',
        deliverables: ['Tuned SIEM correlation rules', 'Automated SOAR playbooks for top 5 incident types', 'Reduced false positive alerts by 50%'],
        hours: 'N/A (Internal Effort)',
        cost: 100000,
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
    'GR04': {
        title: 'Crisis Simulation (BCP/DR) (GR04)',
        description: 'The work plan for this type of simulation would include the planning, design, and execution of a scenario-based crisis exercise (e.g., natural disaster or cyber attack) to test an organization\'s Business Continuity (BCP) and Disaster Recovery (DR) plans.',
        timeline: 'Several weeks',
        deliverables: ['Exercise report with findings', 'Lessons learned', 'Remediation action plan'],
        hours: '40',
        cost: 2400,
        type: 'Internal'
    }
  },
  projectStatusData: {
      statuses: [
          {
              projectId: 'OP01',
              status: 'At Risk',
              calendarDeviation: '+3 weeks',
              budgetDeviation: '+$15,000',
              riskDetected: 'Complexity of legacy log sources is higher than anticipated, requiring custom parser development.',
              mitigationPlan: 'Engaged a specialist for parser development; reprioritizing playbook automation to focus on high-value, low-complexity alerts first.',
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
              projectId: 'GR04',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Scheduling conflicts with key executive stakeholders for the simulation exercise.',
              mitigationPlan: 'Pre-booked tentative slots and sent out a poll to confirm final date; executive sponsor will reinforce importance.',
          }
      ],
      summary: {
          monitoring: [
              { metric: 'Overall Status', value: 'Largely On Track with 1 At-Risk Project', notes: 'SIEM/SOAR Tuning (OP01) requires immediate attention.' },
              { metric: 'Total Budget Deviation', value: '+$15,000', notes: 'Driven by unforeseen complexity in the SIEM/SOAR Tuning project.' },
              { metric: 'Projects with High Risk', value: '1 (OP01 - SIEM/SOAR Tuning)', notes: 'Technical debt with legacy systems is impacting timeline and budget.' },
          ],
          decisionMaking: [
              {
                  area: 'Resource Allocation (OP01)',
                  recommendation: 'Approve the budget for the specialist parser developer to prevent further delays in the SIEM tuning project.',
                  impact: 'Keeps the MTTR reduction goal on track by unblocking the critical path for log source integration.',
              },
              {
                  area: 'Stakeholder Engagement (GR04)',
                  recommendation: 'CISO to personally confirm attendance with executive stakeholders for the crisis simulation.',
                  impact: 'Ensures the BCP/DR test is effective by having key decision-makers present, which is crucial for improving recovery time.',
              },
          ],
      }
  }
};