import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TabbedContent from '../components/TabbedContent';
import { defenseSurfaceData } from '../data/defenseSurfaceData';
import { AiActionPlanItem } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

const Legend: React.FC<{ items: { term: string; definition: string }[], title?: string }> = ({ items, title = "Legend" }) => (
    <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
        <strong className="text-brand-secondary block mb-2">{title}:</strong>
        <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-2">
            {items.map(item => (
                <div key={item.term} className="flex">
                    <dt className="font-bold text-brand-secondary w-24 flex-shrink-0">{item.term}:</dt>
                    <dd>{item.definition}</dd>
                </div>
            ))}
        </dl>
    </div>
);

const InfoCard: React.FC<{ title: string; children: React.ReactNode; description?: string }> = ({ title, children, description }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 animate-fade-in">
        <h3 className="text-lg font-semibold text-brand-secondary mb-2">{title}</h3>
        {description && <p className="text-sm text-brand-muted mb-4">{description}</p>}
        <div className="overflow-x-auto">
            {children}
        </div>
    </div>
);

const StatusBadge: React.FC<{ status: 'Y' | 'N' | 'Detection' | 'Prevention' | 'None' }> = ({ status }) => {
    const colorClasses: Record<string, string> = {
        'Y': 'bg-green-100 text-green-800',
        'N': 'bg-red-100 text-red-800',
        'Detection': 'bg-yellow-100 text-yellow-800',
        'Prevention': 'bg-blue-100 text-blue-800',
        'None': 'bg-gray-200 text-gray-800',
    };
    const textMap: Record<string, string> = {
        'Y': 'Active',
        'N': 'Inactive',
    };
    const text = textMap[status] || status;
    return (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${colorClasses[status]}`}>
            {text}
        </span>
    );
};

const DataAnalyticsTab: React.FC = () => (
    <div className="space-y-6">
        <InfoCard 
            title="Cyber Threat Intelligence Campaign List (CTI)"
            description="This list provides prioritized threat context, focusing on campaigns, threat groups, and TTPs relevant to the organization."
        >
            <table className="min-w-full divide-y divide-brand-border">
                <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Campaign</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Threat Group</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Malware</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">TTPs</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {defenseSurfaceData.ctiCampaigns.map(c => (
                        <tr key={c.campaignName}>
                            <td className="px-3 py-4 text-sm font-medium text-brand-secondary">{c.campaignName}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{c.threatGroup}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{c.malwareUsed}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{c.ttps}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
             <Legend items={[{ term: 'CTI', definition: 'Cyber Threat Intelligence' }, { term: 'TTP', definition: 'Tactic, Technique, and Procedure' }, { term: 'APT', definition: 'Advanced Persistent Threat' }]} />
        </InfoCard>

        <InfoCard
            title="Vulnerability Scanner Dataset (CTEM/VM)"
            description="This dataset focuses on system vulnerabilities and patching status, mapped to high-priority campaign TTPs to assess exposure."
        >
            <table className="min-w-full divide-y divide-brand-border">
                <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Asset</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">TTP</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">CVSS</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Patch</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Active Policy</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Inactive Policy</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {defenseSurfaceData.vulnerabilityScannerAssets.map(a => (
                        <tr key={a.assetName}>
                            <td className="px-3 py-4 text-sm font-medium text-brand-secondary">{a.assetName}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{a.ttpIdName}</td>
                            <td className="px-3 py-4 text-sm text-brand-warning">{a.cvssScore}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{a.patchAvailable}</td>
                            <td className="px-3 py-4 text-sm text-brand-success">{a.activatedPolicy}</td>
                            <td className="px-3 py-4 text-sm text-brand-danger">{a.notActivatedPolicy}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Legend items={[{ term: 'CTEM', definition: 'Continuous Threat Exposure Management' }, { term: 'VM', definition: 'Vulnerability Management' }, { term: 'TTP', definition: 'Tactic, Technique, and Procedure' }, { term: 'CVSS', definition: 'Common Vulnerability Scoring System' }]} />
        </InfoCard>

        <InfoCard
            title="EDR Dataset"
            description="This dataset provides endpoint-level visibility, showing detection rule status and mitigation capabilities against specific TTPs."
        >
            <table className="min-w-full divide-y divide-brand-border">
                <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Asset</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">TTP</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">EDR Rule</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Rule Active</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Mitigation</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {defenseSurfaceData.edrAssets.map(a => (
                        <tr key={a.assetName}>
                            <td className="px-3 py-4 text-sm font-medium text-brand-secondary">{a.assetName}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{a.ttpIdName}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{a.edrRuleIdName}</td>
                            <td className="px-3 py-4 text-sm"><StatusBadge status={a.ruleActivated} /></td>
                            <td className="px-3 py-4 text-sm"><StatusBadge status={a.mitigationStatus} /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Legend items={[{ term: 'EDR', definition: 'Endpoint Detection and Response' }, { term: 'TTP', definition: 'Tactic, Technique, and Procedure' }]} />
        </InfoCard>

        <InfoCard
            title="Use Case Management (Google SecOps)"
            description="This table shows the status and performance of active detection and response use cases in the SIEM/SOAR platform."
        >
            <table className="min-w-full divide-y divide-brand-border">
                <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Use Case</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">TTP ID</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Status</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Alerts (30d)</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">False Positives (30d)</th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Response Playbook</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {defenseSurfaceData.useCases.map(uc => (
                        <tr key={uc.useCaseName}>
                            <td className="px-3 py-4 text-sm font-medium text-brand-secondary">{uc.useCaseName}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{uc.ttpId}</td>
                            <td className="px-3 py-4 text-sm"><StatusBadge status={uc.active} /></td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{uc.alertsLast30Days}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{uc.falsePositivesLast30Days}</td>
                            <td className="px-3 py-4 text-sm text-brand-muted">{uc.actionResponse}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
             <Legend items={[{ term: 'TTP', definition: 'Tactic, Technique, and Procedure' }, { term: 'CSIRT', definition: 'Cyber Security Incident Response Team' }, { term: 'SOAR', definition: 'Security Orchestration, Automation, and Response' }]} />
        </InfoCard>
    </div>
);

const ActionPlanTab: React.FC = () => {
    const [actionPlan, setActionPlan] = useState<AiActionPlanItem[] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const generateActionPlan = async () => {
        setIsLoading(true);
        setError(null);
        setActionPlan(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
             const actionPlanSchema = {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    priority: { type: Type.NUMBER, description: 'Priority rank, with 1 being highest.' },
                    recommendedAction: { type: Type.STRING, description: 'The name of the project or action.' },
                    affectedAssets: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'List of affected asset names (e.g., SRV-DC01).' },
                    securityTechnologies: { type: Type.STRING, description: 'Comma-separated list of technologies involved (e.g., EDR, Qualys, SIEM).'},
                    justification: { type: Type.STRING, description: 'Why this project is a priority based on the data.' },
                    optimizedCost: { type: Type.NUMBER, description: 'Calculated cost based on estimated hours at $150/hour.' },
                    estimatedHours: { type: Type.NUMBER, description: 'Estimated effort in hours for remediation.' },
                  },
                  required: ['priority', 'recommendedAction', 'affectedAssets', 'securityTechnologies', 'justification', 'optimizedCost', 'estimatedHours'],
                },
            };
            
            const prompt = `
            You are an expert AI cybersecurity strategist. Analyze the following datasets: Cyber Threat Intelligence (CTI), Vulnerability Scanner data, Endpoint Detection and Response (EDR) data, and Use Case Management data. Your goal is to identify critical gaps in the defense surface and generate a prioritized action plan to mitigate them, optimizing the security budget.

            Analysis Instructions:
            1. Correlate high-priority campaigns from the CTI list with the other datasets.
            2. Identify high-risk gaps:
                - A TTP from a significant campaign is on an asset with an available patch but an inactive policy/config.
                - A TTP from a significant campaign is not covered by an active EDR rule ('Rule Activated' = N).
                - A TTP from a significant campaign is not covered by an active SIEM Use Case ('Active' = N).
                - An EDR rule for a high-priority TTP is only in 'Detection' mode, leaving a prevention gap.
            3. Create Actionable Projects for each significant gap (e.g., "Deploy Patch and Enable LSA Protection for SRV-DC01", "Activate EDR Rule for Spearphishing on User-PC-42").
            4. For each project, specify the affected assets by name, and list the security technologies involved (e.g., EDR, SIEM, Qualys, Windows Policy).
            5. Prioritize projects based on the threat they mitigate. Estimate effort in hours (e.g., Patching: 8, EDR tuning: 16, New SIEM Use Case: 40). Calculate cost at $150/hour.
            6. Justify each project by explaining the risk it mitigates (e.g., "Closes detection gap for Wormhole Ransom, preventing credential dumping.").

            Input Data:
            CTI Campaigns: ${JSON.stringify(defenseSurfaceData.ctiCampaigns)}
            Vulnerability Scanner Data: ${JSON.stringify(defenseSurfaceData.vulnerabilityScannerAssets)}
            EDR Data: ${JSON.stringify(defenseSurfaceData.edrAssets)}
            Use Case Management Data: ${JSON.stringify(defenseSurfaceData.useCases)}

            Respond ONLY with a valid JSON array that strictly follows the provided schema. Do not include any other text or markdown formatting.
            `;
            
            // @google/genai: Use gemini-3-pro-preview for complex text tasks.
             const response = await ai.models.generateContent({
                model: 'gemini-3-pro-preview',
                contents: prompt,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: actionPlanSchema,
                }
            });

            // @google/genai: Use the .text property to get the response text, not text().
            const parsedPlan = JSON.parse(response.text);
            setActionPlan(parsedPlan);

        } catch (e) {
            console.error(e);
            setError('Failed to generate the action plan. Please check the API configuration and try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
         <InfoCard
            title="AI-Powered Action Plan & Budget Optimization"
            description="This AI agent analyzes the defense surface data to identify priority projects, optimize budget allocation, and estimate remediation efforts."
        >
             <div className="flex justify-center mb-6">
                 <button
                    onClick={generateActionPlan}
                    disabled={isLoading}
                    className="bg-brand-primary text-brand-bg font-bold py-2 px-6 rounded-lg hover:bg-blue-400 transition-colors disabled:bg-brand-muted disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Generating Plan...' : 'Generate AI-Powered Action Plan'}
                </button>
            </div>
            {isLoading && <div className="text-center text-brand-muted">Correlating threat intelligence and analyzing defense gaps...</div>}
            {error && <div className="text-center text-brand-danger bg-red-900/20 p-3 rounded-md">{error}</div>}
            {actionPlan && (
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg">
                            <tr>
                                <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Priority</th>
                                <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Recommended Action</th>
                                <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Affected Assets</th>
                                <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Security Technologies</th>
                                <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Justification</th>
                                <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Effort (Hrs)</th>
                                <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Cost</th>
                            </tr>
                        </thead>
                         <tbody className="bg-brand-surface divide-y divide-brand-border">
                             {actionPlan.sort((a,b) => a.priority - b.priority).map(item => (
                                 <tr key={item.priority}>
                                     <td className="px-3 py-4 whitespace-nowrap text-center text-lg font-bold text-brand-primary">{item.priority}</td>
                                     <td className="px-3 py-4 text-sm font-semibold text-brand-secondary">{item.recommendedAction}</td>
                                     <td className="px-3 py-4 whitespace-nowrap text-sm text-brand-muted">{item.affectedAssets.join(', ')}</td>
                                     <td className="px-3 py-4 text-sm text-brand-muted">{item.securityTechnologies}</td>
                                     <td className="px-3 py-4 text-sm text-brand-muted max-w-md">{item.justification}</td>
                                     <td className="px-3 py-4 whitespace-nowrap text-sm text-brand-muted">{item.estimatedHours}</td>
                                     <td className="px-3 py-4 whitespace-nowrap text-sm font-bold text-brand-primary">${item.optimizedCost.toLocaleString()}</td>
                                 </tr>
                            ))}
                        </tbody>
                    </table>
                     <Legend items={[{ term: 'CTI', definition: 'Cyber Threat Intelligence' }, { term: 'EDR', definition: 'Endpoint Detection and Response' }, { term: 'SIEM', definition: 'Security Information and Event Management' }]} />
                </div>
            )}
        </InfoCard>
    );
};

const DefenseSurface: React.FC = () => {
  const tabs = [
    { label: 'Data Analytics', content: <DataAnalyticsTab /> },
    { label: 'Action Plan', content: <ActionPlanTab /> },
  ];

  return (
    <div>
      <Breadcrumbs path={['Home', 'Defense Surface Management']} />
      <h1 className="text-2xl font-bold text-brand-secondary mb-2">Defense Surface Management</h1>
      <p className="text-brand-muted -mt-1 mb-6">This module correlates threat intelligence with internal security control data to assess the effectiveness of the defense surface against prioritized threats.</p>
      <TabbedContent tabs={tabs} />
    </div>
  );
};

export default DefenseSurface;
