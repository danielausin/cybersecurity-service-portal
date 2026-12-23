export const criticalAssetCoverageData = {
  overallScore: 88,
  targetScore: 95,
  trendData: [
    { month: 'Jan', value: 75 }, { month: 'Feb', value: 78 }, { month: 'Mar', value: 80 },
    { month: 'Apr', value: 82 }, { month: 'May', value: 85 }, { month: 'Jun', value: 88 }
  ],
  projectionData: [
      { month: 'Jun \'24', score: 88, target: 95 },
      { month: 'Jul \'24', score: 89, target: 95 },
      { month: 'Aug \'24', score: 90.5, target: 95 },
      { month: 'Sep \'24', score: 92, target: 95 },
      { month: 'Oct \'24', score: 93.5, target: 95 },
      { month: 'Nov \'24', score: 94.5, target: 95 },
      { month: 'Dec \'24', score: 95, target: 95 },
  ],
  keyProjects: {
    'OP03': {
        title: 'Microsegmentation (OP03)',
        description: 'Implementation of network microsegmentation to isolate critical assets and limit lateral movement in case of a breach.',
        timeline: '7 months',
        deliverables: ['Network traffic analysis report', 'Segmentation policy design', 'Phased implementation plan', 'Validation testing report'],
        hours: 'N/A',
        cost: 12000,
        type: 'External'
    },
    'OP04': {
        title: 'PAM (Privileged Access Mgt.) (OP04)',
        description: 'Deployment of a Privileged Access Management solution to control and log all high-level access sessions.',
        timeline: '7 months',
        deliverables: ['PAM solution deployed', 'All admin accounts onboarded', 'Session recording and auditing enabled'],
        hours: 'N/A',
        cost: 36000,
        type: 'External'
    },
    'EC02': {
        title: 'Database Hardening (EC02)',
        description: 'Strengthening the security of critical transaction databases (SQLi, IDOR) at the code and configuration level.',
        timeline: '5 months',
        deliverables: ['Hardening standard defined', 'Critical databases hardened', 'Configuration templates updated'],
        hours: 'N/A',
        cost: 2400,
        type: 'Internal'
    },
    'CC04': {
        title: 'Data-at-Rest Protection (CC04)',
        description: 'Disk or file-level encryption on all servers containing Call Center information.',
        timeline: '4 months',
        deliverables: ['Encryption policy defined', 'Encryption deployed on target servers', 'Key management process documented'],
        hours: 'N/A',
        cost: 40000,
        type: 'Internal'
    },
    'MA02': {
        title: 'MFA Implementation (MA02)',
        description: 'Implementation of mandatory multi-factor authentication in the mobile application.',
        timeline: '3 months',
        deliverables: ['MFA solution integrated', 'User enrollment process defined', 'Full rollout to all users'],
        hours: 'N/A',
        cost: 50000,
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
              riskDetected: 'Discovery phase identified complex legacy application dependencies.',
              mitigationPlan: 'Phased rollout plan adjusted to address legacy apps in a separate stage.',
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
              projectId: 'CC04',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'Potential performance impact of full-disk encryption on older servers.',
              mitigationPlan: 'Performance baseline testing conducted; identified servers requiring hardware refresh prior to rollout.',
          },
          {
              projectId: 'MA02',
              status: 'On Track',
              calendarDeviation: 'None',
              budgetDeviation: 'On Budget',
              riskDetected: 'User experience concerns with MFA friction.',
              mitigationPlan: 'Implementing adaptive MFA policies based on risk; communication plan developed to explain benefits to users.',
          }
      ],
      summary: {
          monitoring: [
              { metric: 'Overall Status', value: 'Largely On Track with 1 At-Risk Project', notes: 'PAM project (OP04) requires close supervision.' },
              { metric: 'Total Budget Deviation', value: '+$5,100', notes: 'Driven by scope expansion in the PAM project.' },
              { metric: 'Projects with High Risk', value: '1 (OP04 - PAM)', notes: 'Scope and resource challenges are being managed.' },
              { metric: 'Completed Projects', value: '1 of 5', notes: 'Database Hardening (EC02) was completed successfully.' },
          ],
          decisionMaking: [
              {
                  area: 'Resource Management (OP04)',
                  recommendation: 'Formalize Phase 2 for the remaining PAM accounts to ensure budget and timeline clarity for future planning.',
                  impact: 'Provides clear expectations to stakeholders and allows the current phase to complete successfully.',
              },
              {
                  area: 'Infrastructure Planning (CC04)',
                  recommendation: 'Approve budget for hardware refresh identified during encryption testing.',
                  impact: 'Prevents performance degradation of critical call center applications and ensures successful project completion.',
              },
          ],
      }
  }
};