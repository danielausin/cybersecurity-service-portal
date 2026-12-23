
import { TrendPoint } from '../types';

export interface IamMetric {
  id: string;
  name: string;
  description: string;
  value: string;
  target: string;
  threshold: string;
  status: 'Critical' | 'Warning' | 'Success';
  situationSummary: string;
  potentialImpact: string;
  remediationSteps: string[];
  evidence?: { entity: string; details: string; system: string }[];
}

export const identityHygiene: IamMetric[] = [
  { 
    id: 'orphaned-accounts',
    name: 'Orphaned Accounts', 
    description: 'Active accounts with no associated active identity in HRIS.', 
    value: '2.4%', 
    target: '0%', 
    threshold: '> 2%', 
    status: 'Critical',
    situationSummary: 'The current rate of 2.4% exceeds our high-risk threshold. Audit logs indicate that 35 accounts remain active for employees who left the organization over 30 days ago.',
    potentialImpact: 'Orphaned accounts are prime targets for external attackers and malicious insiders as they are often unmonitored.',
    remediationSteps: [
        'Perform an immediate sweep and disable detected orphaned accounts.',
        'Automate the joiner-mover-leaver (JML) process via HRIS integration.',
        'Implement weekly reconciliation reports between AD and HRIS.'
    ],
    evidence: [
        { entity: 'svc_old_dev_admin', details: 'User: Mike Henderson (Terminated 2024-01-12)', system: 'On-Prem AD' },
        { entity: 'j.smith_temp', details: 'User: Jane Smith (Contract Ended 2023-11-05)', system: 'Azure AD' },
        { entity: 'test_user_alpha', details: 'Stale manual account with no HR mapping', system: 'Linux Prod Cluster' }
    ]
  },
  { 
    id: 'inactive-accounts',
    name: 'Inactive Accounts', 
    description: 'Accounts not logged into for >90 days.', 
    value: '12%', 
    target: '< 5%', 
    threshold: '> 10%', 
    status: 'Critical',
    situationSummary: '12% of the total identity pool has been inactive for more than 90 days. This indicates a lack of automated lifecycle management and "license bloat".',
    potentialImpact: 'Inactive accounts increase the attack surface and result in unnecessary SaaS licensing costs.',
    remediationSteps: [
        'Trigger automated notification to account owners for re-validation.',
        'Disable accounts automatically after 100 days of inactivity.',
        'Revoke licenses associated with inactive identities.'
    ],
    evidence: [
        { entity: 'ext_audit_view', details: 'Last Login: 2023-05-14 10:22 AM', system: 'Salesforce' },
        { entity: 'marketing_guest_01', details: 'Last Login: 2023-08-21 14:45 PM', system: 'Google Workspace' },
        { entity: 'd.williams@legacy.com', details: 'Unused M365 E5 License', system: 'Azure AD' }
    ]
  },
  { 
    id: 'non-human-ratio',
    name: 'Non-Human Identity Ratio', 
    description: 'Ratio of Service Accounts/Bots vs. Human Users.', 
    value: '4.2:1', 
    target: 'N/A', 
    threshold: '> 3:1', 
    status: 'Warning',
    situationSummary: 'The ratio has increased from 3.5:1 last quarter to 4.2:1. This is driven by rapid microservices adoption without a formal Service Account governance policy.',
    potentialImpact: 'Unmanaged non-human identities often have static, long-lived credentials, leading to hard-coded secret exposure.',
    remediationSteps: [
        'Implement a Secret Management vault (e.g., HashiCorp, Azure Key Vault).',
        'Require an internal "owner" for every service account created.',
        'Rotate non-human credentials every 90 days.'
    ],
    evidence: [
        { entity: 'app-sync-bot-prod-04', details: 'No owner tag; Static API Key usage', system: 'AWS IAM' },
        { entity: 'db-backup-agent-77', details: 'Password last changed 420 days ago', system: 'On-Prem SQL' },
        { entity: 'kube-internal-sa', details: 'Cluster-wide admin permissions', system: 'Kubernetes' }
    ]
  },
  { 
    id: 'shadow-identities',
    name: 'Shadow Identities', 
    description: 'Accounts created directly in target systems, bypassing the IAM tool.', 
    value: '3', 
    target: '0%', 
    threshold: 'Any > 0', 
    status: 'Critical',
    situationSummary: 'EASM scans detected 3 administrative accounts in our AWS production environment that were not provisioned via our central IdP.',
    potentialImpact: 'Shadow identities bypass security controls like MFA and conditional access, providing a back-door for attackers.',
    remediationSteps: [
        'Immediate deletion of the 3 unauthorized accounts.',
        'Enforce "SCIM only" provisioning for all cloud applications.',
        'Set up alerts for manual account creation in CSPM.'
    ],
    evidence: [
        { entity: 'aws_temp_root_admin', details: 'Created manually by IP 192.168.1.55', system: 'AWS Prod' },
        { entity: 'emergency_recovery_usr', details: 'Bypasses Okta SSO; Local password', system: 'GitHub Org' },
        { entity: 'dev_ops_backup', details: 'Detected via dark web credential leak', system: 'Legacy Linux Box' }
    ]
  },
];

export const privilegedAccess: IamMetric[] = [
  { 
    id: 'standing-privileges',
    name: 'Standing Privileges', 
    description: '% of admins with permanent "Always On" admin rights.', 
    value: '28%', 
    target: '< 10%', 
    threshold: '> 25%', 
    status: 'Critical',
    situationSummary: '28% of administrative users have permanent access. Our goal is to move towards a Zero Standing Privileges (ZSP) model.',
    potentialImpact: 'If an admin workstation is compromised, the attacker has immediate, permanent access to sensitive systems.',
    remediationSteps: [
        'Roll out Just-In-Time (JIT) access via our PAM solution.',
        'Mandate approval workflows for all sensitive role activations.',
        'Perform a quarterly audit of "Always On" role assignments.'
    ],
    evidence: [
        { entity: 'p.brown_admin', details: 'Domain Admin - Permanent Membership', system: 'Active Directory' },
        { entity: 'Global Admin Group', details: '14 users with static high-privilege assignments', system: 'M365 / Azure' },
        { entity: 'cloud_architect_role', details: 'Broad CRUD permissions on all VPCs', system: 'GCP Console' }
    ]
  },
  { 
    id: 'mfa-privileged',
    name: 'MFA for Privileged Users', 
    description: '% of admin accounts protected by Phishing-resistant MFA.', 
    value: '94%', 
    target: '100%', 
    threshold: '< 100%', 
    status: 'Warning',
    situationSummary: 'While 100% have MFA, only 94% are using phishing-resistant methods (FIDO2/WebAuthn). 6% still rely on SMS/Push.',
    potentialImpact: 'Standard MFA is vulnerable to AitM (Adversary-in-the-Middle) phishing attacks.',
    remediationSteps: [
        'Standardize on Hardware Security Keys (YubiKeys) for all admins.',
        'Disable SMS and Voice-based MFA factors for privileged roles.',
        'Enforce number matching for all Push-based authentication.'
    ],
    evidence: [
        { entity: 'Admin-User-12', details: 'Auth Method: SMS (Legacy)', system: 'Entra ID' },
        { entity: 'Cloud-Engineer-03', details: 'Auth Method: Microsoft Authenticator (Push only)', system: 'Entra ID' },
        { entity: 'DBA_Lead_Account', details: 'MFA Exception enabled for troubleshooting', system: 'Okta' }
    ]
  },
  { 
    id: 'vaulted-credentials',
    name: 'Vaulted Credentials', 
    description: '% of local admin/root passwords managed in a Vault.', 
    value: '88%', 
    target: '100%', 
    threshold: '< 90%', 
    status: 'Warning',
    situationSummary: '88% of servers are integrated with the vault. Gap remains primarily in legacy on-prem Linux environments.',
    potentialImpact: 'Unvaulted credentials often use weak, static passwords that are reused across multiple systems.',
    remediationSteps: [
        'Accelerate the onboarding of legacy Linux servers to the PAM vault.',
        'Enforce automatic password rotation upon check-in.',
        'Deploy agents to automate local account discovery.'
    ],
    evidence: [
        { entity: 'root@prod-lx-05', details: 'Not found in CyberArk; Password set manually', system: 'Linux RHEL' },
        { entity: 'Administrator@WinApp01', details: 'Account active; Password aged 240 days', system: 'Windows Server' },
        { entity: 'ESXi_Host_Alpha', details: 'Local root user unmanaged', system: 'VMware vCenter' }
    ]
  },
  { 
    id: 'session-monitoring',
    name: 'Privileged Session Monitoring', 
    description: '% of admin sessions recorded and audited.', 
    value: '65%', 
    target: '100%', 
    threshold: '< 100%', 
    status: 'Critical',
    situationSummary: 'Only 65% of sessions are recorded. RDP/SSH sessions directly to cloud instances are currently bypassing the PAM gateway.',
    potentialImpact: 'Lack of session recording significantly hinders forensic investigations during a breach.',
    remediationSteps: [
        'Mandate PAM gateway for all cloud-based RDP and SSH traffic.',
        'Disable direct console access to virtual machines.',
        'Enable automated session auditing for high-risk commands.'
    ],
    evidence: [
        { entity: 'User: adm_lee', details: 'Direct SSH to AWS EC2 instance (Bypassed Gateway)', system: 'SIEM Logs' },
        { entity: 'User: dev_smith', details: 'RDP Session on 3389 without session recording', system: 'VPC Flow Logs' },
        { entity: 'SessionID: 98221', details: 'Corrupted recording file; inaccessible audit trail', system: 'PAM Vault' }
    ]
  },
];

export const authAccess: IamMetric[] = [
  { 
    id: 'mfa-coverage',
    name: 'MFA Effective Coverage', 
    description: 'Total user base with at least one active MFA factor.', 
    value: '92%', 
    target: '100%', 
    threshold: '< 95%', 
    status: 'Warning',
    situationSummary: '92% coverage is high, but the 8% gap represents 120 users in our sales department who have yet to complete enrollment.',
    potentialImpact: 'Single-factor authentication is the primary vector for credential harvesting attacks.',
    remediationSteps: [
        'Enforce a "MFA or Lockout" policy for the remaining 8% of users.',
        'Automate enrollment reminders via company Slack/Teams.',
        'Provide localized help-desk support for MFA setup.'
    ],
    evidence: [
        { entity: 'User Group: Sales_Spain', details: '12 employees missing MFA factor', system: 'Azure AD' },
        { entity: 'User: r.gonzalez@corp.es', details: 'Status: Pending Enrollment since 2024-01-01', system: 'Okta' },
        { entity: 'Contractor Group', details: 'MFA not required for external portal access', system: 'Citrix Gateway' }
    ]
  },
  { 
    id: 'legacy-auth',
    name: 'Legacy Auth Usage', 
    description: 'Number of sign-ins using POP, IMAP, or Basic Auth.', 
    value: '142', 
    target: '0', 
    threshold: '> 0', 
    status: 'Critical',
    situationSummary: '142 sign-ins detected using Basic Auth this month, primarily from legacy scripts and old mobile devices.',
    potentialImpact: 'Legacy protocols do not support MFA, making them an easy target for password spraying.',
    remediationSteps: [
        'Explicitly block legacy authentication at the Entra ID level.',
        'Identify and migrate legacy scripts to OAuth 2.0.',
        'Force update for outdated mobile mail clients.'
    ],
    evidence: [
        { entity: 'Service_Sync_Script', details: 'Using IMAP protocol with hardcoded credentials', system: 'Exchange Online' },
        { entity: 'User: m.vazquez', details: 'Login via Android Mail v4.0 (POP3)', system: 'Entra ID' },
        { entity: 'IP: 185.22.41.10', details: '15 failed login attempts via SMTP Auth', system: 'Azure Sentinel' }
    ]
  },
  { 
    id: 'impossible-travel',
    name: 'Impossible Travel Alerts', 
    description: 'Geographically anomalous login attempts.', 
    value: '8/day', 
    target: 'Monitor', 
    threshold: '> 5/day', 
    status: 'Warning',
    situationSummary: 'Averaging 8 alerts daily. 60% are confirmed as valid user travel, but 40% remain unverified.',
    potentialImpact: 'Impossible travel is a high-fidelity indicator of account takeover (ATO).',
    remediationSteps: [
        'Implement automated "Step-up MFA" for all travel alerts.',
        'Integrate HR travel system with IAM to auto-whitelist known travel.',
        'Enable auto-remediation (account lock) for high-risk travel anomalies.'
    ],
    evidence: [
        { entity: 'User: j.doe', details: 'Login: Madrid (09:00) -> Login: Singapore (09:45)', system: 'Entra ID' },
        { entity: 'User: admin_test', details: 'Login: VPN Spain -> Login: Tor Exit Node (Russia)', system: 'Cloud App Security' },
        { entity: 'Token Hijack Alert', details: 'Session cookie used from unauthorized IP range', system: 'MDR Telemetry' }
    ]
  },
  { 
    id: 'sso-adoption',
    name: 'SSO Adoption Rate', 
    description: '% of corporate applications integrated into Central IdP.', 
    value: '68%', 
    target: '> 90%', 
    threshold: '< 70%', 
    status: 'Critical',
    situationSummary: '68% adoption indicates that 32% of apps still use siloed credentials. Most are department-specific SaaS tools.',
    potentialImpact: 'Siloed logins lead to password fatigue and inability to revoke access centrally during offboarding.',
    remediationSteps: [
        'Map the remaining 32% of apps and prioritize SAML/OIDC integration.',
        'Revoke expense approval for apps that do not support SSO.',
        'Utilize CASB to detect and force SSO on unsanctioned cloud apps.'
    ],
    evidence: [
        { entity: 'CreativeCloud_SaaS', details: 'Standalone local passwords; No MFA sync', system: 'Adobe Cloud' },
        { entity: 'HR_Benefit_Portal', details: 'Legacy login page; No OIDC support', system: 'External Vendor' },
        { entity: 'Internal_Wiki_Dev', details: 'HTTP Basic Auth; No centralized identity', system: 'On-Prem Server' }
    ]
  },
];

export const iamGovernance: IamMetric[] = [
  { 
    id: 'attestation-completion',
    name: 'Attestation Completion', 
    description: '% of access reviews finished within the deadline.', 
    value: '82%', 
    target: '100%', 
    threshold: '< 90%', 
    status: 'Critical',
    situationSummary: 'Last quarter review only reached 82%. Delays were mainly observed in the Engineering department.',
    potentialImpact: 'Incomplete reviews lead to privilege creep and non-compliance with ISO 27001 / SOC2.',
    remediationSteps: [
        'Introduce manager performance metrics for attestation completion.',
        'Simplify the review interface for non-technical managers.',
        'Automate "Negative Attestation" (auto-revoke) for non-responses.'
    ],
    evidence: [
        { entity: 'Review Cycle Q1-2024', details: 'Eng-Ops Group: 45 pending certifications', system: 'SailPoint' },
        { entity: 'Manager: L. Thompson', details: 'Overdue by 15 days; 120 users unverified', system: 'IAM Portal' },
        { entity: 'Finance-RW Permissions', details: '30 users retained access despite no audit response', system: 'ERP Core' }
    ]
  },
  { 
    id: 'sod-violations',
    name: 'SoD Violations', 
    description: 'Active "Segregation of Duties" conflicts.', 
    value: '14', 
    target: '0', 
    threshold: '> 5', 
    status: 'Critical',
    situationSummary: '14 active conflicts detected where users can both request and approve financial transactions.',
    potentialImpact: 'SoD violations facilitate internal fraud and financial mismanagement.',
    remediationSteps: [
        'Immediate cleanup of the 14 identified conflicts.',
        'Implement automated SoD checks within the access request portal.',
        'Perform monthly forensic audits of transaction logs.'
    ],
    evidence: [
        { entity: 'User: accountant_01', details: 'Conflict: Invoice Creation + Payment Approval', system: 'SAP S/4HANA' },
        { entity: 'User: dev_lead_x', details: 'Conflict: Code Commit + Prod Deploy Approval', system: 'GitHub / Jenkins' },
        { entity: 'SoD Rule 42 Violation', details: 'Admin access + Audit log deletion rights', system: 'System Logs' }
    ]
  },
  { 
    id: 'birthright-provisioning',
    name: 'Birthright Provisioning', 
    description: '% of users getting access automatically on Day 1.', 
    value: '42%', 
    target: '> 80%', 
    threshold: '< 50%', 
    status: 'Critical',
    situationSummary: 'Currently, most access is manual. New hires wait an average of 3 days to be fully operational.',
    potentialImpact: 'Low automation reduces productivity and leads to "one-off" access grants that are never revoked.',
    remediationSteps: [
        'Define standard Role-Based Access Control (RBAC) per department.',
        'Integrate HRIS with IAM for auto-triggering Day 1 access.',
        'Standardize on "Starter Bundles" for common applications.'
    ],
    evidence: [
        { entity: 'New Hire Ticket: #7782', details: 'Access to Email delayed by 48 hours', system: 'ServiceNow' },
        { entity: 'Batch Onboarding 2024-03', details: 'Manual VPN credential generation required for 15 users', system: 'IT Operations' },
        { entity: 'Salesforce Provisioning', details: 'Account created 5 days after start date', system: 'HR Sync Logs' }
    ]
  },
];

export const iamActionPlan = [
  { id: 'IAM-PRJ-01', project: 'Zero Standing Privilege (ZSP) Rollout', target: 'Tier-0 Admins', effort: '400h', deadline: 'Q3 2025', cost: 60000, priority: 'Critical', justification: 'Directly mitigates the 28% Standing Privileges risk identified in privileged access.' },
  { id: 'IAM-PRJ-02', project: 'Legacy Auth Hard-Block Implementation', target: 'M365/Entra ID', effort: '120h', deadline: 'Q2 2025', cost: 18000, priority: 'Critical', justification: 'Eliminates 142 detected Basic Auth sign-ins, closing a critical entry vector.' },
  { id: 'IAM-PRJ-03', project: 'Shadow Identity Remediation & Guardrails', target: 'Cloud Subscriptions', effort: '160h', deadline: 'Q2 2025', cost: 24000, priority: 'Critical', justification: 'Addresses 3 unauthorized admin identities detected in production cloud environments.' },
  { id: 'IAM-PRJ-04', project: 'Automated SoD Conflict Resolution', target: 'ERP/Finance Systems', effort: '300h', deadline: 'Q4 2025', cost: 45000, priority: 'Critical', justification: 'Remediates 14 high-risk Segregation of Duties violations in financial systems.' },
  { id: 'IAM-PRJ-05', project: 'Phishing-Resistant MFA Standard', target: 'All Employees', effort: '500h', deadline: 'Q1 2026', cost: 75000, priority: 'High', justification: 'Closes the 6% gap in phishing-resistant MFA for privileged users and improves overall 92% coverage.' },
  { id: 'IAM-PRJ-06', project: 'SAML/OIDC SSO Integration Phase 2', target: 'Siloed SaaS Apps', effort: '350h', deadline: 'Q4 2025', cost: 52500, priority: 'High', justification: 'Targets the 32% of apps currently bypassing the central IdP to reach the >90% adoption target.' },
  { id: 'IAM-PRJ-07', project: 'HRIS-Driven Joiner/Leaver Automation', target: 'Active Directory/Okta', effort: '250h', deadline: 'Q3 2025', cost: 37500, priority: 'High', justification: 'Directly addresses the 2.4% orphaned account rate by automating lifecycle events.' },
  { id: 'IAM-PRJ-08', project: 'PAM Session Gateway Enforcement', target: 'Cloud & On-prem Infrastructure', effort: '200h', deadline: 'Q4 2025', cost: 30000, priority: 'High', justification: 'Improves Privileged Session Monitoring from 65% to the 100% target.' },
  { id: 'IAM-PRJ-09', project: 'Birthright Access Policy Engine', target: 'Cross-Departmental', effort: '180h', deadline: 'Q2 2025', cost: 27000, priority: 'Medium', justification: 'Automates Day 1 access to improve birthright provisioning from 42% to 80%.' },
  { id: 'IAM-PRJ-10', project: 'Cleanup of Inactive/License Bloat', target: 'SaaS Catalog', effort: '80h', deadline: 'Q2 2025', cost: 12000, priority: 'Medium', justification: 'Remediates 12% inactive account rate, reducing attack surface and licensing costs.' },
];

export const iamBudgetTrend: TrendPoint[] = [
  { month: 'Jan', maintenance: 15000, projects: 5000 },
  { month: 'Feb', maintenance: 15000, projects: 8000 },
  { month: 'Mar', maintenance: 16000, projects: 12000 },
  { month: 'Apr', maintenance: 16000, projects: 15000 },
  { month: 'May', maintenance: 16500, projects: 22000 },
  { month: 'Jun', maintenance: 17000, projects: 25000 },
];
