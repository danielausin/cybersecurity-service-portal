export interface LiteracyScoreComponent {
  category: string;
  score: number; // out of 10
  weight: number; // should sum to 1
  description: string;
}

export interface EngagementActivity {
  date: string;
  type: 'Board Presentation' | 'Workshop' | '1-on-1 Briefing' | 'Report';
  topic: string;
  attendees: string;
  feedbackScore: number; // out of 5
}

export interface ActionPlanItem {
  id: string;
  action: string;
  description: string;
  owner: 'CISO' | 'GRC Lead';
  deadline: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
}

export const literacyData = {
  overallScore: 7.8,
  targetScore: 8.5,
  trendData: [
    { month: 'Jan', value: 6.5 },
    { month: 'Feb', value: 6.8 },
    { month: 'Mar', value: 7.0 },
    { month: 'Apr', value: 7.2 },
    { month: 'May', value: 7.5 },
    { month: 'Jun', value: 7.8 },
  ],
  scoreBreakdown: [
    { category: 'Frequency of Discussions', score: 8, weight: 0.3, description: 'Security is a standing agenda item at all board meetings.' },
    { category: 'Understanding of Top Risks', score: 7, weight: 0.4, description: 'Board members can identify and articulate the top 3 business risks tied to cybersecurity.' },
    { category: 'Formal Strategy Approval', score: 9, weight: 0.2, description: 'The cybersecurity strategy and budget were formally reviewed and approved by the board.' },
    { category: 'Engagement in Simulations', score: 7, weight: 0.1, description: 'Participation and decision-making quality in the last tabletop crisis simulation exercise.' },
  ] as LiteracyScoreComponent[],
  engagementActivities: [
    { date: '2024-06-15', type: 'Board Presentation', topic: 'Q2 Cybersecurity Posture & Risk Update', attendees: 'Full Board, CEO, CFO', feedbackScore: 4.5 },
    { date: '2024-05-20', type: 'Workshop', topic: 'AI Risks & Opportunities in Cybersecurity', attendees: 'Board Technology Committee', feedbackScore: 4.8 },
    { date: '2024-04-10', type: 'Report', topic: 'Annual Threat Landscape Report', attendees: 'Full Board (distributed)', feedbackScore: 4.2 },
    { date: '2024-03-18', type: '1-on-1 Briefing', topic: 'Digital Transformation Security Risks', attendees: 'CEO, Board Chair', feedbackScore: 5.0 },
  ] as EngagementActivity[],
  actionPlan: [
    { id: 'LP-01', action: 'Develop Quantified Risk Dashboard', description: 'Create a simplified dashboard for the board that presents top risks in financial terms (Project GR03).', owner: 'CISO', deadline: '2024-08-30', status: 'In Progress' },
    { id: 'LP-02', action: 'Q3 Ransomware Tabletop Exercise', description: 'Schedule and conduct a crisis simulation focused on a ransomware scenario with board participation.', owner: 'GRC Lead', deadline: '2024-09-15', status: 'Not Started' },
    { id: 'LP-03', action: 'External Speaker Briefing', description: 'Invite an external industry expert to present to the board on emerging cybersecurity trends and governance.', owner: 'CISO', deadline: '2024-11-01', status: 'Not Started' },
  ] as ActionPlanItem[],
  keyProjects: {
    'GR03': {
        title: 'Risk Metrics (Board Reporting) (GR03)',
        description: 'The work plan for Risk Metrics (Board Reporting) (GR03) focuses on establishing, developing, and generating a periodic Risk Metrics Report for the Board of Directors. The plan begins with Defining Requirements and Key Risk Indicators (KRIs) (Week 1-2). This is followed by Data Collection and Analysis (Week 3-4), where the necessary information is compiled. The final step is the Design, Development, and Review of the Final Report (Week 5-6), ensuring the format and content meet the Board\'s needs.',
        timeline: '6 weeks',
        deliverables: ['KRI Definition Document', 'Board Risk Metrics Report (GR03)'],
        hours: '120',
        cost: 7200,
        type: 'Internal'
    }
  },
  projectStatusData: {
      statuses: [
          {
              projectId: 'GR03',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Dependency on finance department for providing raw data for KRIs.',
              mitigationPlan: 'Weekly sync with finance data owner established; data schema provided ahead of schedule.',
          }
      ],
      summary: {
          monitoring: [
              { metric: 'Overall Status', value: 'On Track', notes: 'Project is proceeding as planned.' },
              { metric: 'Budget Status', value: 'On Budget', notes: 'No unexpected costs have been incurred.' },
              { metric: 'Identified Risks', value: '1 (Low)', notes: 'Data dependency risk is being actively managed.' },
          ],
          decisionMaking: [
              {
                  area: 'Stakeholder Management',
                  recommendation: 'CISO to present preliminary KRI definitions to the Board Technology Committee for early feedback.',
                  impact: 'Ensures final report aligns perfectly with board expectations, preventing rework and increasing the report\'s value.',
              }
          ],
      }
  },
  projectionData: [
      { month: 'Jun \'24', score: 7.8, target: 8.5 },
      { month: 'Jul \'24', score: 7.9, target: 8.5 },
      { month: 'Aug \'24', score: 8.2, target: 8.5 },
      { month: 'Sep \'24', score: 8.4, target: 8.5 },
      { month: 'Oct \'24', score: 8.5, target: 8.5 },
    ],
};