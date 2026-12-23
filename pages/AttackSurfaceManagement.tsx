
import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TabbedContent from '../components/TabbedContent';
import { asmData } from '../data/asmData';
import { GoogleGenAI, Type } from "@google/genai";
import { AiActionPlanItem } from '../types';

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

const SeverityBadge: React.FC<{ severity: 'Critical' | 'High' | 'Medium' | 'Low' | string }> = ({ severity }) => {
    const severityCleaned = severity.split(' ')[0] as 'Critical' | 'High' | 'Medium' | 'Low';
    const colorClasses: { [key: string]: 'bg-red-200 text-red-900' | 'bg-yellow-200 text-yellow-900' | 'bg-blue-200 text-blue-900' | 'bg-green-200 text-green-900' } = {
        'Critical': 'bg-red-200 text-red-900',
        'High': 'bg-yellow-200 text-yellow-900',
        'Medium': 'bg-blue-200 text-blue-900',
        'Low': 'bg-green-200 text-green-900',
    };
    return (
        <span className={`px-2.5 py-0.5 inline-flex text-sm leading-5 font-bold rounded-full ${colorClasses[severityCleaned] || 'bg-gray-200 text-gray-800'}`}>
            {severity}
        </span>
    );
};

const UrgencyBadge: React.FC<{ urgency: 'IMMEDIATE' | 'HIGH' | 'MEDIUM' | 'LOW' }> = ({ urgency }) => {
    const colorClasses = {
        'IMMEDIATE': 'bg-red-500 text-white',
        'HIGH': 'bg-yellow-500 text-black',
        'MEDIUM': 'bg-blue-500 text-white',
        'LOW': 'bg-green-500 text-white',
    };
    return (
        <span className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-bold rounded-full ${colorClasses[urgency]}`}>
            {urgency}
        </span>
    );
};

const EasmTab: React.FC = () => (
    <div className="space-y-6">
        <InfoCard title="Exposed Assets" description="Externally visible assets discovered through automated scanning and enumeration.">
            <table className="min-w-full divide-y divide-brand-border">
                <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Identifier</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Type</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Subsidiary</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Platform</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Criticality</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Discovery Method</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {asmData.assets.map(asset => (
                        <tr key={asset.id}>
                            <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{asset.identifier}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{asset.assetType}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{asset.subsidiary}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{asset.servicePlatform}</td>
                            <td className="px-4 py-4 text-sm"><SeverityBadge severity={asset.criticality} /></td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{asset.discoveryMethod}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Legend items={[{ term: 'EASM', definition: 'External Attack Surface Management' }, { term: 'TLS', definition: 'Transport Layer Security' }, { term: 'ACL', definition: 'Access Control List' }]} />
        </InfoCard>

        <InfoCard title="Identified Vulnerabilities" description="Vulnerabilities, misconfigurations, and policy violations found on external assets.">
            <table className="min-w-full divide-y divide-brand-border">
                 <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Asset</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Issue Type</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Details</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Severity</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Remediation</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {asmData.vulnerabilities.map(vuln => (
                        <tr key={vuln.assetId + vuln.details}>
                            <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{vuln.identifier}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{vuln.issueType}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{vuln.details}</td>
                            <td className="px-4 py-4 text-sm"><SeverityBadge severity={vuln.severity} /></td>
                            <td className="px-4 py-4 text-sm text-brand-warning">{vuln.remediation}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Legend items={[{ term: 'CVE', definition: 'Common Vulnerabilities and Exposures' }, { term: 'PoC', definition: 'Proof of Concept' }, { term: 'HSTS', definition: 'HTTP Strict Transport Security' }]} />
        </InfoCard>

        <InfoCard title="Prioritized Risks" description="Risks adjusted based on exploitability, asset criticality, and data proximity, with recommended urgency.">
            <table className="min-w-full divide-y divide-brand-border">
                 <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Urgency</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Issue Details</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Severity</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Business Criticality</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Adj. Risk Score</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Recommended Action</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {asmData.risks.map(risk => (
                        <tr key={risk.assetId + risk.issueDetails}>
                            <td className="px-4 py-4 text-sm"><UrgencyBadge urgency={risk.remediationUrgency} /></td>
                            <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{risk.issueDetails}</td>
                            <td className="px-4 py-4 text-sm text-brand-warning">{risk.severity}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{risk.assetBusinessCriticality}</td>
                            <td className="px-4 py-4 text-sm font-bold text-brand-primary">{risk.adjustedRiskScore.toFixed(1)}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{risk.recommendedAction}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Legend items={[{ term: 'PII', definition: 'Personally Identifiable Information' }, { term: 'RCE', definition: 'Remote Code Execution' }, { term: 'KEV', definition: 'Known Exploited Vulnerabilities Catalog' }]} />
        </InfoCard>
    </div>
);

const IasmTab: React.FC = () => (
     <div className="space-y-6">
        <InfoCard title="Exposed Assets" description="Internally discovered assets with potential security weaknesses.">
            <table className="min-w-full divide-y divide-brand-border">
                 <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Identifier</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Type</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Platform</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Criticality</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Discovery Method</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {asmData.internalAssets.map(asset => (
                        <tr key={asset.id}>
                            <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{asset.identifier}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{asset.assetType}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{asset.servicePlatform}</td>
                            <td className="px-4 py-4 text-sm"><SeverityBadge severity={asset.criticality} /></td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{asset.discoveryMethod}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Legend items={[{ term: 'IASM', definition: 'Internal Attack Surface Management' }, { term: 'CI/CD', definition: 'Continuous Integration/Continuous Deployment' }]} />
        </InfoCard>

        <InfoCard title="Identified Vulnerabilities" description="Vulnerabilities, misconfigurations, and policy violations found on internal assets.">
            <table className="min-w-full divide-y divide-brand-border">
                <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Asset</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Issue Type</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Details</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Severity</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Remediation</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {asmData.internalVulnerabilities.map(vuln => (
                        <tr key={vuln.assetId + vuln.details}>
                            <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{vuln.identifier}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{vuln.issueType}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{vuln.details}</td>
                            <td className="px-4 py-4 text-sm"><SeverityBadge severity={vuln.severity} /></td>
                            <td className="px-4 py-4 text-sm text-brand-warning">{vuln.remediation}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </InfoCard>

        <InfoCard title="Prioritized Risks" description="Internal risks adjusted based on exploitability, ISMS criticality, and data proximity.">
             <table className="min-w-full divide-y divide-brand-border">
                <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Urgency</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Issue Details</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Severity</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">ISMS Criticality</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Adj. Risk Score</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Recommended Action</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {asmData.internalRisks.map(risk => (
                        <tr key={risk.assetId + risk.issueDetails}>
                            <td className="px-4 py-4 text-sm"><UrgencyBadge urgency={risk.remediationUrgency} /></td>
                            <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{risk.issueDetails}</td>
                            <td className="px-4 py-4 text-sm text-brand-warning">{risk.severity}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{risk.ismsAssetCriticality}</td>
                            <td className="px-4 py-4 text-sm font-bold text-brand-primary">{risk.adjustedRiskScore.toFixed(1)}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{risk.recommendedAction}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </InfoCard>
    </div>
);

const DataAnalysisTab: React.FC = () => {
    const tabs = [
        { label: 'External Attack Surface (EASM)', content: <EasmTab /> },
        { label: 'Internal Attack Surface (IASM)', content: <IasmTab /> },
    ];
    return <TabbedContent tabs={tabs} />;
};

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
                    priority: { type: Type.NUMBER },
                    recommendedAction: { type: Type.STRING },
                    affectedAssets: { type: Type.ARRAY, items: { type: Type.STRING } },
                    securityTechnologies: { type: Type.STRING },
                    justification: { type: Type.STRING },
                    optimizedCost: { type: Type.NUMBER },
                    estimatedHours: { type: Type.NUMBER },
                  },
                  required: ['priority', 'recommendedAction', 'affectedAssets', 'securityTechnologies', 'justification', 'optimizedCost', 'estimatedHours'],
                },
            };
            
            const prompt = `
            You are an expert AI cybersecurity strategist. Your task is to analyze comprehensive Attack Surface Management (ASM) data, which includes both external (EASM) and internal (IASM) findings, to generate a prioritized, cost-optimized action plan.

            Analysis Instructions:
            1.  Review both the external and internal prioritized risk tables.
            2.  Focus on risks with 'IMMEDIATE' or 'HIGH' remediation urgency. These are your top priorities.
            3.  Create a single, consolidated action plan. For each high-priority risk, formulate a clear 'Recommended Action' project (e.g., "Remediate S3 Public Write Access," "Patch Confluence Server," "Disable Unsecured Redis").
            4.  List the specific affected assets for each action.
            5.  Identify the key security technologies needed for remediation (e.g., AWS IAM, Patch Management, Network Firewall, PAM).
            6.  Provide a concise justification for each action's priority, linking it directly to the business impact (e.g., "Prevents public data corruption," "Blocks initial access vector for ransomware," "Eliminates critical lateral movement path").
            7.  Estimate the effort in hours for each action (e.g., simple config change: 4 hrs; patching: 16 hrs; architectural change: 40 hrs).
            8.  Calculate the 'optimizedCost' based on an hourly rate of $150.
            9.  Assign a priority number, starting with 1 for the highest-risk item (e.g., the one with the highest Adjusted Risk Score and 'IMMEDIATE' urgency).

            Input Data:
            External Risks: ${JSON.stringify(asmData.risks)}
            Internal Risks: ${JSON.stringify(asmData.internalRisks)}
            
            Respond ONLY with a valid JSON array that strictly follows the provided schema. Do not include any other text or markdown formatting.
            `;
            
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
            title="AI-Powered Remediation Plan"
            description="This AI agent analyzes and correlates both internal and external attack surface risks to generate a single, prioritized, and cost-optimized remediation roadmap."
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
            {isLoading && <div className="text-center text-brand-muted">Correlating internal and external risks...</div>}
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
                </div>
            )}
        </InfoCard>
    );
};

const AttackSurfaceManagement: React.FC = () => {
    const tabs = [
        { label: 'Data Analysis', content: <DataAnalysisTab /> },
        { label: 'AI Action Plan', content: <ActionPlanTab /> },
    ];

    return (
        <div>
            <Breadcrumbs path={['Home', 'Attack Surface Management']} />
            <h1 className="text-2xl font-bold text-brand-secondary mb-2">Attack Surface Management</h1>
            <p className="text-brand-muted -mt-1 mb-6">Discover, analyze, and remediate risks across your internal and external attack surfaces.</p>
            <TabbedContent tabs={tabs} />
        </div>
    );
};

export default AttackSurfaceManagement;
