import { CtiCampaign, VulnerabilityScannerAsset, EdrAsset, UseCase } from '../types';

const ctiCampaigns: CtiCampaign[] = [
  { campaignName: 'Operation Golden Ticket', threatGroup: 'APT29 (Cozy Bear)', malwareUsed: 'UNC2020 Dropper, Duke', ttps: 'T1078.001 (Valid Accounts: Domain Accounts), T1059.003 (Command and Scripting Interpreter: Windows Command Shell), T1071.001 (Application Layer Protocol: HTTP/HTTPS)' },
  { campaignName: 'Wormhole Ransom', threatGroup: 'FIN10', malwareUsed: 'LockBit 3.0', ttps: 'T1486 (Data Encrypted for Impact), T1003.001 (OS Credential Dumping: LSASS Memory), T1566.001 (Phishing: Spearphishing Attachment)' },
  { campaignName: 'Cloud Leaker', threatGroup: 'Unkown (Initial Access Broker)', malwareUsed: 'Information Stealer (e.g., RedLine)', ttps: 'T1566.002 (Phishing: Spearphishing Link), T1537 (Transfer Data to Cloud Account), T1583.001 (Acquisition: Domains)' },
  { campaignName: 'Project Shadow', threatGroup: 'Lapsus$', malwareUsed: 'Custom Scripts', ttps: 'T1550.002 (Use Alternate Authentication Material: Application Access Token), T1098.006 (Account Manipulation: Modify Cloud Account), T1078.004 (Valid Accounts: Cloud Accounts)' },
];

const vulnerabilityScannerAssets: VulnerabilityScannerAsset[] = [
  { assetName: 'SRV-DC01', ipAddress: '10.10.1.5', ttpIdName: 'T1003.001 (LSASS Memory Dump)', cvssScore: '8.8 (High)', associatedCampaign: 'Wormhole Ransom', patchAvailable: 'Yes', activatedPolicy: 'Credential Guard (Active)', notActivatedPolicy: 'LSA Protection (Disabled)' },
  { assetName: 'Web-DMZ01', ipAddress: '192.168.2.10', ttpIdName: 'T1059.003 (Windows Cmd Shell)', cvssScore: '7.5 (High)', associatedCampaign: 'Operation Golden Ticket', patchAvailable: 'No', activatedPolicy: 'Application Whitelisting (Monitoring Mode)', notActivatedPolicy: 'AppLocker Enforcement (Disabled)' },
  { assetName: 'User-PC-42', ipAddress: '10.10.3.15', ttpIdName: 'T1566.001 (Spearphishing Attachment)', cvssScore: '5.3 (Medium)', associatedCampaign: 'Wormhole Ransom', patchAvailable: 'Yes', activatedPolicy: 'Macro Security (High)', notActivatedPolicy: 'Protected View for Attachments (User Override)' },
  { assetName: 'Azure-Storage', ipAddress: 'N/A', ttpIdName: 'T1537 (Transfer to Cloud Account)', cvssScore: '9.0 (Critical)', associatedCampaign: 'Cloud Leaker', patchAvailable: 'Yes', activatedPolicy: 'Conditional Access (Active)', notActivatedPolicy: 'Public Access Prevention (Disabled)' },
];

const edrAssets: EdrAsset[] = [
  { assetName: 'SRV-DC01', ttpIdName: 'T1003.001 (LSASS Dump)', malware: 'UNC2020 Dropper', edrRuleIdName: 'EDR-MEM-005 (LSASS Access Attempt)', ruleActivated: 'Y', mitigationStatus: 'Detection' },
  { assetName: 'Web-DMZ01', ttpIdName: 'T1059.003 (Cmd Shell)', malware: 'Duke', edrRuleIdName: 'EDR-SHELL-012 (Suspicious Process Spawn)', ruleActivated: 'Y', mitigationStatus: 'Prevention' },
  { assetName: 'User-PC-42', ttpIdName: 'T1566.001 (Spearphishing)', malware: 'LockBit 3.0', edrRuleIdName: 'EDR-FILE-045 (Office Macro Exec)', ruleActivated: 'N', mitigationStatus: 'None' },
  { assetName: 'User-PC-18', ttpIdName: 'T1078.004 (Cloud Accounts)', malware: 'Custom Scripts', edrRuleIdName: 'EDR-API-001 (Unusual Cloud API Call)', ruleActivated: 'Y', mitigationStatus: 'Detection' },
  { assetName: 'SRV-DB03', ttpIdName: 'T1071.001 (HTTP/S C2)', malware: 'Duke', edrRuleIdName: 'EDR-NET-003 (Known Bad C2 Domain)', ruleActivated: 'Y', mitigationStatus: 'Prevention' },
];

const useCases: UseCase[] = [
  { useCaseName: 'LSASS Memory Dumping Attempt', ttpId: 'T1003.001', ttpTactic: 'Credential Access', logSource: 'EDR, Windows Security Log (4656)', active: 'Y', alertsLast30Days: 5, falsePositivesLast30Days: 1, actionResponse: 'Isolate Host, Collect Memory Dump, Notify CSIRT' },
  { useCaseName: 'New Persistence via Scheduled Task', ttpId: 'T1053.005', ttpTactic: 'Persistence, Execution', logSource: 'EDR, Windows Task Scheduler Log', active: 'Y', alertsLast30Days: 12, falsePositivesLast30Days: 8, actionResponse: 'Analyze Task Content, Delete Task if Malicious, Alert Admin' },
  { useCaseName: 'Unusual Data Volume Outbound', ttpId: 'T1041', ttpTactic: 'Exfiltration', logSource: 'Firewall Logs, Proxy Logs', active: 'Y', alertsLast30Days: 3, falsePositivesLast30Days: 2, actionResponse: 'Block Destination IP, Analyze User/Source, Restrict Bandwidth' },
  { useCaseName: 'Lateral Movement (Admin Share)', ttpId: 'T1021.002', ttpTactic: 'Lateral Movement', logSource: 'EDR, Sysmon (File Share Activity)', active: 'Y', alertsLast30Days: 8, falsePositivesLast30Days: 3, actionResponse: 'Isolate Source/Destination, Block SMB from Source, Request Justification' },
  { useCaseName: 'Multi-Factor Authentication Bypass', ttpId: 'T1110.003', ttpTactic: 'Credential Access', logSource: 'SSO/Identity Provider Logs', active: 'Y', alertsLast30Days: 1, falsePositivesLast30Days: 0, actionResponse: 'Force Password Reset, Revoke Session Tokens, Alert User/Manager' },
  { useCaseName: 'Disabled Security Software', ttpId: 'T1562.001', ttpTactic: 'Defense Evasion', logSource: 'EDR, Configuration Management Logs', active: 'Y', alertsLast30Days: 25, falsePositivesLast30Days: 1, actionResponse: 'Auto-Reinstall/Re-Enable Software (via SOAR), Create High Priority Ticket' },
  { useCaseName: 'Unusual Geo-Login followed by Activity', ttpId: 'T1078', ttpTactic: 'Valid Accounts', logSource: 'VPN/Remote Access Logs, Cloud Access Logs', active: 'Y', alertsLast30Days: 6, falsePositivesLast30Days: 4, actionResponse: 'Request User Confirmation (via Email/SMS), Block Session if No Response' },
  { useCaseName: 'Ransomware File Extension Observed', ttpId: 'T1486', ttpTactic: 'Impact', logSource: 'File Server Logs, EDR', active: 'Y', alertsLast30Days: 0, falsePositivesLast30Days: 0, actionResponse: 'Containment Playbook: Snapshot/Backup, Kill Processes, Isolate Network' },
  { useCaseName: 'Suspicious PowerShell Command Line', ttpId: 'T1059.001', ttpTactic: 'Execution', logSource: 'EDR, Windows PowerShell Logs', active: 'N', alertsLast30Days: 'N/A', falsePositivesLast30Days: 'N/A', actionResponse: 'N/A (Rule is in Testing Phase)' },
  { useCaseName: 'Cloud Function Malicious Deployment', ttpId: 'T1078.004', ttpTactic: 'Persistence', logSource: 'Cloud Logging (AWS CloudTrail, Azure Monitor)', active: 'Y', alertsLast30Days: 2, falsePositivesLast30Days: 0, actionResponse: 'Automated Rollback, Quarantine Account, Notify Cloud Security Team' },
];


export const defenseSurfaceData = {
  ctiCampaigns,
  vulnerabilityScannerAssets,
  edrAssets,
  useCases,
};