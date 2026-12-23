
import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TabbedContent from '../components/TabbedContent';
import TrendChart from '../components/TrendChart';
import { threatIntelligenceData } from '../data/threatIntelligenceData';
import { ThreatMaturityDetail, ComplianceFrameworkCoverage, IsoControlTtpMapping, RuleBreakdown } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend as RechartsLegend, Tooltip, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid } from 'recharts';


const InfoCard: React.FC<{ title: string; children: React.ReactNode, description?: string }> = ({ title, children, description }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-brand-secondary mb-2">{title}</h3>
        {description && <p className="text-sm text-brand-muted mb-4">{description}</p>}
        {children}
    </div>
);

const Legend: React.FC<{ items: { term: string; definition: string }[], title?: string }> = ({ items, title = "Legend" }) => (
    <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
        <strong className="text-brand-secondary block mb-2">{title}:</strong>
        <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-2">
            {items.map(item => (
                <div key={item.term} className="flex">
                    <dt className="font-bold text-brand-secondary w-16 flex-shrink-0">{item.term}:</dt>
                    <dd>{item.definition}</dd>
                </div>
            ))}
        </dl>
    </div>
);

const MetricCard: React.FC<{ title: string; value: string | number }> = ({ title, value }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
        <h4 className="text-brand-muted text-sm font-semibold uppercase">{title}</h4>
        <p className="text-3xl font-bold text-brand-primary mt-2">{value}</p>
    </div>
);

const CheckIcon: React.FC<{ checked: boolean }> = ({ checked }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${checked ? 'text-brand-success' : 'text-brand-danger'}`} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);


const MaturityMeter: React.FC<{ activated: number; available: number }> = ({ activated, available }) => {
    const percentage = available > 0 ? (activated / available) * 100 : 0;
    const color = percentage >= 80 ? 'bg-brand-success' : percentage >= 50 ? 'bg-brand-warning' : 'bg-brand-danger';
    return (
        <div>
            <div className="w-full bg-brand-bg rounded-full h-2.5">
                <div className={`${color} h-2.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
            </div>
            <p className="text-xs text-brand-muted text-right mt-1">{activated}/{available} rules active ({Math.round(percentage)}%)</p>
        </div>
    );
};

const riskColorClass = (risk: 'High' | 'Medium' | 'Low' | string | undefined) => {
    switch (risk) {
        case 'High': return 'text-brand-danger font-bold';
        case 'Medium': return 'text-brand-warning';
        case 'Low': return 'text-brand-success';
        default: return 'text-brand-muted';
    }
};

const ThreatMaturityRow: React.FC<{ item: ThreatMaturityDetail }> = ({ item }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <>
            <tr className="cursor-pointer hover:bg-brand-bg" onClick={() => setIsExpanded(!isExpanded)}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">
                    {item.ttpName} ({item.ttpId})
                    <div className="text-xs text-brand-muted">Actors: {item.actors.join(', ')}</div>
                    <div className="text-xs text-brand-muted">Malware: {item.malware.join(', ')}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted w-1/4">
                    <MaturityMeter activated={item.activatedRules} available={item.availableRules} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                     <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 text-brand-muted transition-transform ${isExpanded ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </td>
            </tr>
            {isExpanded && (
                <tr>
                    <td colSpan={3} className="p-0">
                        <div className="bg-brand-bg p-4 space-y-4">
                             <div>
                                <h4 className="text-sm font-semibold text-brand-secondary mb-2">Affected Systems & Exposure Details</h4>
                                <div className="overflow-x-auto max-h-60">
                                    <table className="min-w-full">
                                        <thead className="border-b border-brand-border sticky top-0 bg-brand-bg">
                                            <tr>
                                                <th className="py-2 px-2 text-left text-xs font-medium text-brand-muted uppercase">System & Service Line</th>
                                                <th className="py-2 px-2 text-center text-xs font-medium text-brand-muted uppercase">EDR</th>
                                                <th className="py-2 px-2 text-center text-xs font-medium text-brand-muted uppercase">VM</th>
                                                <th className="py-2 px-2 text-center text-xs font-medium text-brand-muted uppercase">Critical</th>
                                                <th className="py-2 px-2 text-left text-xs font-medium text-brand-muted uppercase">Risk (Inherent/Residual)</th>
                                                <th className="py-2 px-2 text-left text-xs font-medium text-brand-muted uppercase">Exposure Score</th>
                                                <th className="py-2 px-2 text-left text-xs font-medium text-brand-muted uppercase">Actual Residual Risk</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-brand-border">
                                            {item.affectedSystems.map(system => (
                                                <tr key={system.name}>
                                                    <td className="py-2 px-2 text-sm text-brand-secondary">{system.name}<div className="text-xs text-brand-primary capitalize">{system.serviceLine}</div></td>
                                                    <td className="py-2 px-2 text-center"><CheckIcon checked={system.edr} /></td>
                                                    <td className="py-2 px-2 text-center"><CheckIcon checked={system.vm} /></td>
                                                    <td className="py-2 px-2 text-center"><CheckIcon checked={system.isCritical} /></td>
                                                    <td className="py-2 px-2 text-sm text-brand-muted"><span className={riskColorClass(system.inherentRisk)}>{system.inherentRisk}</span> / <span className={riskColorClass(system.residualRisk)}>{system.residualRisk}</span></td>
                                                    <td className="py-2 px-2 text-sm font-bold text-brand-primary">{system.exposureScoring}</td>
                                                    <td className={`py-2 px-2 text-sm ${riskColorClass(system.residualRiskActual)}`}>{system.residualRiskActual}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                             </div>
                             <div>
                                <h4 className="text-sm font-semibold text-brand-secondary mb-2">Detection Rule Breakdown & Gaps</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {item.ruleBreakdown.map(rb => (
                                        <div key={rb.platform} className="bg-brand-surface border border-brand-border rounded-md p-3">
                                            <h5 className="font-semibold text-brand-primary text-center">{rb.platform}</h5>
                                            <MaturityMeter activated={rb.activated} available={rb.available} />
                                            <div className="mt-2">
                                                <h6 className="text-xs font-semibold text-brand-muted">Non-Activated Rules:</h6>
                                                <ul className="text-xs text-brand-warning list-disc list-inside pl-1 max-h-20 overflow-y-auto">
                                                    {rb.notActivated.map(rule => <li key={rule}>{rule}</li>)}
                                                </ul>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                             </div>
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
};


const DataAnalysisTab: React.FC = () => (
    <div className="space-y-6">
        <InfoCard title="Threat Profile" description="This section summarizes the organization's specific threat landscape, including relevant threat actors, campaigns, and malware families.">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <p className="text-sm text-brand-muted font-semibold">Context</p>
                    <p><span className="font-semibold text-brand-secondary">Industry:</span> {threatIntelligenceData.threatProfile.industry}</p>
                    <p><span className="font-semibold text-brand-secondary">Location:</span> {threatIntelligenceData.threatProfile.location}</p>
                    <p><span className="font-semibold text-brand-secondary">Assets:</span> {threatIntelligenceData.threatProfile.cloudAssets.join(', ')}</p>
                </div>
                 <div>
                    <p className="text-sm text-brand-muted font-semibold">Key Threats</p>
                    <p><span className="font-semibold text-brand-secondary">Campaigns:</span> {threatIntelligenceData.threatProfile.campaigns.join(', ')}</p>
                    <p><span className="font-semibold text-brand-secondary">Actors:</span> {threatIntelligenceData.threatProfile.actors.join(', ')}</p>
                </div>
                 <div>
                    <p className="text-sm text-brand-muted font-semibold">Malware</p>
                     <p>{threatIntelligenceData.threatProfile.malware.join(', ')}</p>
                </div>
            </div>
            <Legend items={[{ term: 'GCP', definition: 'Google Cloud Platform' }]} />
        </InfoCard>

        <InfoCard title="Threat Exposure" description="This table details the organization's detection maturity against specific TTPs, showing affected systems and rule coverage gaps.">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">TTP & Threat Details</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Detection Maturity</th>
                             <th scope="col" className="px-6 py-3"></th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {threatIntelligenceData.threatMaturity.map(item => <ThreatMaturityRow key={item.ttpId} item={item} />)}
                    </tbody>
                </table>
            </div>
            <Legend items={[{ term: 'TTP', definition: 'Tactic, Technique, and Procedure' }, { term: 'EDR', definition: 'Endpoint Detection and Response' }, { term: 'VM', definition: 'Vulnerability Management' }]} />
        </InfoCard>

         <InfoCard title="Use Case Details by Platform inside UCM inventory" description="This section breaks down the activation status of detection use cases across different security platforms within the UCM inventory.">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {threatIntelligenceData.platformUseCases.map(p => (
                     <div key={p.platform} className="bg-brand-bg border border-brand-border p-4 rounded-md">
                         <h4 className="font-bold text-brand-primary mb-3 text-center">{p.platform}</h4>
                         <div>
                             <h5 className="font-semibold text-brand-success mb-2 text-sm">Activated ({p.activated.length})</h5>
                             <ul className="list-disc list-inside text-xs text-brand-muted space-y-1 max-h-24 overflow-y-auto">
                                 {p.activated.map(uc => <li key={uc}>{uc}</li>)}
                             </ul>
                         </div>
                         <div className="mt-4">
                             <h5 className="font-semibold text-brand-warning mb-2 text-sm">Not Activated ({p.notActivated.length})</h5>
                              <ul className="list-disc list-inside text-xs text-brand-muted space-y-1 max-h-24 overflow-y-auto">
                                 {p.notActivated.map(uc => <li key={uc}>{uc}</li>)}
                             </ul>
                         </div>
                     </div>
                 ))}
            </div>
            <Legend items={[{ term: 'UCM', definition: 'Use Case Management' }]} />
        </InfoCard>
    </div>
);

const ActionPlanTab: React.FC = () => {
    const [showImpactScenarios, setShowImpactScenarios] = useState(false);
    const [expandedScenario, setExpandedScenario] = useState<number | null>(null);

    const handleToggleScenario = (id: number) => {
        setExpandedScenario(expandedScenario === id ? null : id);
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <MetricCard title="IOCs Tracked" value={threatIntelligenceData.proactiveHuntMetrics.iocs} />
                <MetricCard title="IOAs Tracked" value={threatIntelligenceData.proactiveHuntMetrics.ioas} />
                <MetricCard title="Hunts in Progress" value={threatIntelligenceData.proactiveHuntMetrics.campaignsInProgress} />
                <MetricCard title="Hunts Completed" value={threatIntelligenceData.proactiveHuntMetrics.campaignsCompleted} />
            </div>
            
            <InfoCard title="New Cyber Threat Campaigns (Last 30 Days)" description="This table lists recently identified threat campaigns, their primary TTPs, and the status of corresponding detection rules.">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Campaign</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Primary TTP</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Detections Status</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Source Feed</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {threatIntelligenceData.newCyberCampaigns.map(c => (
                                <tr key={c.campaignName}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{c.campaignName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{c.ttp}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">
                                        {c.detections.map(d => `${d.platform}: ${d.enabled}E/${d.disabled}D`).join(' | ')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{c.vendorFeed}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <Legend items={[{ term: 'TTP', definition: 'Tactic, Technique, and Procedure' }, { term: 'E/D', definition: 'Enabled/Disabled Detections' }]} />
            </InfoCard>

            <InfoCard title="AI-Driven Negative Impact Scenarios" description="This AI agent analyzes CTI and asset criticality to model the financial impact of the Top 5 most probable attack vectors against the organization.">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex-grow">
                        <h4 className="text-md font-semibold text-brand-secondary">{threatIntelligenceData.aiNegativeImpactScenarios.agentName}</h4>
                    </div>
                    <button
                        onClick={() => setShowImpactScenarios(!showImpactScenarios)}
                        className="bg-brand-primary text-brand-bg font-bold py-2 px-4 rounded-lg hover:bg-blue-400 transition-colors flex-shrink-0"
                    >
                        {showImpactScenarios ? 'Hide Scenarios' : 'Generate Impact Scenarios'}
                    </button>
                </div>

                {showImpactScenarios && (
                    <div className="mt-6 space-y-2 animate-fade-in">
                        {threatIntelligenceData.aiNegativeImpactScenarios.scenarios.map(scenario => (
                            <div key={scenario.id} className="bg-brand-bg rounded-lg border border-brand-border">
                                <button
                                    className="w-full p-4 text-left flex justify-between items-center"
                                    onClick={() => handleToggleScenario(scenario.id)}
                                    aria-expanded={expandedScenario === scenario.id}
                                    aria-controls={`scenario-details-${scenario.id}`}
                                >
                                    <span className="font-semibold text-brand-secondary">{scenario.id}. {scenario.vectorName}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 text-brand-muted transition-transform ${expandedScenario === scenario.id ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>
                                {expandedScenario === scenario.id && (
                                    <div id={`scenario-details-${scenario.id}`} className="p-4 border-t border-brand-border space-y-4">
                                        <div>
                                            <h5 className="font-semibold text-brand-secondary text-sm mb-1">Vector Description</h5>
                                            <p className="text-sm text-brand-muted">{scenario.vectorDescription}</p>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <h5 className="font-semibold text-brand-secondary text-sm mb-1">Involved TTPs</h5>
                                                <ul className="list-disc list-inside text-sm text-brand-muted">
                                                    {scenario.ttps.map(ttp => <li key={ttp.id}>{ttp.name} ({ttp.id})</li>)}
                                                </ul>
                                            </div>
                                            <div>
                                                <h5 className="font-semibold text-brand-secondary text-sm mb-1">Target Assets</h5>
                                                <ul className="list-disc list-inside text-sm text-brand-muted">
                                                    {scenario.targetAssets.map(asset => <li key={asset}>{asset}</li>)}
                                                </ul>
                                            </div>
                                        </div>
                                        <div>
                                            <h5 className="font-semibold text-brand-secondary text-sm mb-2">Potential Financial Loss</h5>
                                            <table className="min-w-full text-sm">
                                                <thead className="bg-brand-surface">
                                                    <tr>
                                                        <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">E-commerce</th>
                                                        <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Call Center</th>
                                                        <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Mobile App</th>
                                                        <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Total</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr className="border-t border-brand-border">
                                                        <td className="px-4 py-2 text-brand-warning">${Math.round(scenario.potentialLoss.ecommerce).toLocaleString()}</td>
                                                        <td className="px-4 py-2 text-brand-warning">${Math.round(scenario.potentialLoss.callCenter).toLocaleString()}</td>
                                                        <td className="px-4 py-2 text-brand-warning">${Math.round(scenario.potentialLoss.mobileApp).toLocaleString()}</td>
                                                        <td className="px-4 py-2 font-bold text-brand-danger">${Math.round(scenario.potentialLoss.total).toLocaleString()}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
                <Legend items={[{ term: 'CTI', definition: 'Cyber Threat Intelligence' }, { term: 'TTP', definition: 'Tactic, Technique, and Procedure' }]} />
            </InfoCard>

            <InfoCard title="Targeted Systems & Vulnerabilities under New Cyber Threat Campaigns" description="This table shows specific systems vulnerable to active campaigns, their vulnerability details, and patch availability.">
                <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">System</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Vulnerability (CVSS)</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Patch Available</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {threatIntelligenceData.targetSystems.map(s => (
                                <tr key={s.systemName}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{s.systemName} ({s.os})</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{s.vulnerability} <span className={`font-bold ${s.cvss >= 9 ? 'text-brand-danger' : s.cvss >= 7 ? 'text-orange-500' : 'text-brand-warning'}`}>({s.cvss})</span></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={s.patchAvailable ? 'text-brand-success' : 'text-brand-danger'}>{s.patchAvailable ? `Yes (${s.vendor})` : 'No'}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <Legend items={[{ term: 'CVSS', definition: 'Common Vulnerability Scoring System' }, { term: 'CVE', definition: 'Common Vulnerabilities and Exposures' }]} />
            </InfoCard>
            <InfoCard title="Attacked Companies (OSINT)" description="This list, gathered from Open-Source Intelligence, shows other companies in the financial sector that have been recently targeted.">
                <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Company Name</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Source</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {threatIntelligenceData.attackedCompanies.map(c => (
                                <tr key={c.name}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{c.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{c.source}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <Legend items={[{ term: 'OSINT', definition: 'Open-Source Intelligence' }]} />
            </InfoCard>

            <InfoCard title="Proactive Threat Hunting Campaigns" description="This table details ongoing and completed threat hunting campaigns based on threat intelligence, listing specific IOCs and IOAs.">
                <div className="overflow-x-auto max-h-[40rem]">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Campaign</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Indicators (TTP)</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {threatIntelligenceData.proactiveThreatHunts.map(h => (
                                <tr key={h.campaign}>
                                    <td className="px-6 py-4 align-top whitespace-nowrap text-sm font-medium text-brand-secondary">{h.campaign}</td>
                                    <td className="px-6 py-4 text-sm text-brand-muted max-w-2xl">
                                        {h.iocs.length > 0 && <div>
                                            <div className="font-semibold text-brand-secondary">IOCs:</div>
                                            <ul className="list-disc pl-5">
                                                {h.iocs.map(ioc => <li key={ioc.value}><span className="font-semibold">{ioc.type}:</span> <span className="break-all">{ioc.value}</span> ({ioc.ttpId})</li>)}
                                            </ul>
                                        </div>}
                                        {h.ioas.length > 0 && <div className="mt-2">
                                            <div className="font-semibold text-brand-secondary">IOAs:</div>
                                            <ul className="list-disc pl-5">
                                                {h.ioas.map(ioa => <li key={ioa.description}><span className="font-semibold">{ioa.type}:</span> {ioa.description} ({ioa.ttpId})</li>)}
                                            </ul>
                                        </div>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Legend items={[{ term: 'IOC', definition: 'Indicator of Compromise' }, { term: 'IOA', definition: 'Indicator of Attack' }, { term: 'TTP', definition: 'Tactic, Technique, and Procedure' }]} />
            </InfoCard>

            <InfoCard title="Compromised Asset Status" description="This table provides a real-time status of assets identified as compromised, along with the recommended action guide for containment and remediation.">
                <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Asset</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Action Guide</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {threatIntelligenceData.compromisedAssets.map(asset => (
                                <tr key={asset.assetName}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{asset.assetName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            asset.status === 'Contained' ? 'bg-green-100 text-green-800' :
                                            asset.status === 'Remediating' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-blue-100 text-blue-800'
                                        }`}>
                                            {asset.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-brand-muted">{asset.actionGuide}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Legend items={[{ term: 'EDR', definition: 'Endpoint Detection and Response' }, { term: 'IOC', definition: 'Indicator of Compromise' }]} />
            </InfoCard>
        </div>
    )
};

const BudgetImpactTab: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <MetricCard title="Adv. Threat Hunt Budget" value={`$${threatIntelligenceData.advancedHuntsBudget.toLocaleString()}`} />
                <MetricCard title="CTI Service Budget" value={`$${threatIntelligenceData.ctiServiceBudget.toLocaleString()}`} />
                <MetricCard title="Hunts in Progress" value={threatIntelligenceData.advancedHunts.inProgress} />
                <MetricCard title="Hunts in Progess Associated Cost" value={`$${threatIntelligenceData.advancedHunts.cost.toLocaleString()}`} />
            </div>

            <InfoCard title="Threat Intelligence Service Deliverables" description="This section provides an overview of actionable intelligence produced, including stolen credentials, malicious domains, and detected malware.">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <h4 className="font-semibold text-brand-secondary mb-2">Stolen Credentials ({threatIntelligenceData.deliverables.stolenCredentials.length})</h4>
                        <div className="max-h-48 overflow-y-auto pr-2 bg-brand-bg p-2 rounded">
                            <ul className="list-disc list-inside text-sm text-brand-muted space-y-1">
                                {threatIntelligenceData.deliverables.stolenCredentials.map(c => <li key={c.credential}>{c.credential}</li>)}
                            </ul>
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold text-brand-secondary mb-2">Malicious Domains ({threatIntelligenceData.deliverables.maliciousDomains.length})</h4>
                        <div className="max-h-48 overflow-y-auto pr-2 bg-brand-bg p-2 rounded">
                            <ul className="list-disc list-inside text-sm text-brand-muted space-y-1">
                                {threatIntelligenceData.deliverables.maliciousDomains.map(d => <li key={d.domain}>{d.domain} ({d.status})</li>)}
                            </ul>
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold text-brand-secondary mb-2">Detected Malware ({threatIntelligenceData.deliverables.detectedMalware.length})</h4>
                        <div className="max-h-48 overflow-y-auto pr-2 bg-brand-bg p-2 rounded">
                            <ul className="list-disc list-inside text-sm text-brand-muted space-y-1">
                                {threatIntelligenceData.deliverables.detectedMalware.map(m => <li key={m.hash} title={m.hash}>{m.name}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            </InfoCard>

            <InfoCard title="Trend line of budget/potential loss by Service Line" description="This chart compares the monthly CTI budget against the potential financial loss from a 24-hour service unavailability for each critical service line.">
                <ResponsiveContainer width="100%" height={400}>
                    <ComposedChart data={threatIntelligenceData.serviceLinePotentialLossTrend} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis dataKey="month" stroke="#8B949E" />
                        <YAxis
                            yAxisId="left"
                            orientation="left"
                            stroke="#58A6FF"
                            tickFormatter={(value) => `$${Number(value) / 1000}K`}
                            label={{ value: 'CTI Budget', angle: -90, position: 'insideLeft', fill: '#58A6FF' }}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            stroke="#D29922"
                            tickFormatter={(value) => `$${Number(value) / 1000}K`}
                            label={{ value: 'Potential Loss (24h)', angle: 90, position: 'insideRight', fill: '#D29922' }}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }}
                            formatter={(value: number) => `$${Math.round(value).toLocaleString()}`}
                        />
                        <RechartsLegend wrapperStyle={{ color: '#C9D1D9' }} />
                        <Bar yAxisId="left" dataKey="budget" name="CTI Budget" fill="#58A6FF" />
                        <Line yAxisId="right" type="monotone" dataKey="ecommerceLoss" name="E-commerce Loss" stroke="#D29922" strokeWidth={2} dot={false} />
                        <Line yAxisId="right" type="monotone" dataKey="callCenterLoss" name="Call Center Loss" stroke="#A371F7" strokeWidth={2} dot={false} />
                        <Line yAxisId="right" type="monotone" dataKey="mobileAppLoss" name="Mobile App Loss" stroke="#F85149" strokeWidth={2} dot={false} />
                    </ComposedChart>
                </ResponsiveContainer>
                <Legend items={[{ term: 'CTI', definition: 'Cyber Threat Intelligence' }]} />
            </InfoCard>

        </div>
    );
}

const ThreatIntelligence: React.FC = () => {
  const tabs = [
    { label: 'Data Analysis', content: <DataAnalysisTab /> },
    { label: 'Action Plan', content: <ActionPlanTab /> },
    { label: 'Budget Impact', content: <BudgetImpactTab /> },
  ];

  return (
    <div>
      <Breadcrumbs path={['Home', 'Threat exposure']} />
      <h1 className="text-2xl font-bold text-brand-secondary mb-2">Threat exposure</h1>
      <p className="text-brand-muted -mt-1 mb-6">This module provides a comprehensive overview of the threat landscape, exposure analysis, and proactive threat hunting activities.</p>
      <TabbedContent tabs={tabs} />
    </div>
  );
};

export default ThreatIntelligence;
