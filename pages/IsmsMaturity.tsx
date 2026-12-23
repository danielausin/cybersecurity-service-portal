
import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TabbedContent from '../components/TabbedContent';
import { threatIntelligenceData } from '../data/threatIntelligenceData';
import { resilienceData } from '../data/resilienceData';
import { ComplianceFrameworkCoverage, IsoControlTtpMapping } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Legend as RechartsLegend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; description?: string }> = ({ title, children, description }) => (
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
                    <dt className="font-bold text-brand-secondary w-24 flex-shrink-0">{item.term}:</dt>
                    <dd>{item.definition}</dd>
                </div>
            ))}
        </dl>
    </div>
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

const riskColorClass = (risk: 'High' | 'Medium' | 'Low' | 'Critical' | string | undefined) => {
    switch (risk) {
        case 'Critical': return 'text-brand-danger font-bold animate-pulse';
        case 'High': return 'text-brand-danger font-bold';
        case 'Medium': return 'text-brand-warning';
        case 'Low': return 'text-brand-success';
        default: return 'text-brand-muted';
    }
};

const ComplianceRadarChart: React.FC<{ data: ComplianceFrameworkCoverage[], title: string }> = ({ data, title }) => (
    <div className="text-center">
         <h4 className="font-semibold text-brand-secondary mb-2">{title}</h4>
        <ResponsiveContainer width="100%" height={350}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#30363D" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#8B949E', fontSize: 12 }} />
                <Radar name="Current Maturity" dataKey="maturity" stroke="#58A6FF" fill="#58A6FF" fillOpacity={0.6} />
                <Radar name="Potential Maturity" dataKey="potentialMaturity" stroke="#3FB950" fill="#3FB950" fillOpacity={0.4} />
                <RechartsLegend wrapperStyle={{color: '#C9D1D9', paddingTop: '20px'}}/>
                <Tooltip
                    contentStyle={{
                        backgroundColor: '#161B22',
                        borderColor: '#30363D',
                        color: '#C9D1D9'
                    }}
                />
            </RadarChart>
        </ResponsiveContainer>
    </div>
);

const RuleBreakdownTooltip: React.FC<{ breakdown: IsoControlTtpMapping['ruleBreakdown'] }> = ({ breakdown }) => (
    <div className="bg-brand-bg border border-brand-border p-2 rounded-md text-xs shadow-lg">
        <p className="font-bold mb-1">Detection Rules Breakdown:</p>
        {breakdown.map(b => (
            <div key={b.platform}>
                <span className="font-semibold">{b.platform}:</span> {b.activated} / {b.available}
            </div>
        ))}
    </div>
);

const DataAnalysisTab: React.FC = () => {
    const ttpsInThreatProfile = threatIntelligenceData.threatMaturity.map(tm => tm.ttpId);
    const filteredIsoMappings = threatIntelligenceData.isoControlMappings.filter(m => ttpsInThreatProfile.includes(m.ttpId));

    return (
        <div className="space-y-6">
            <InfoCard title="ISO 27001 Security Controls Overview" description="This chart visualizes the current and potential maturity levels across different ISO 27001 control domains.">
                 <ComplianceRadarChart data={threatIntelligenceData.isoFrameworkCoverage} title="ISO 27001 Coverage by Domain"/>
            </InfoCard>

            <InfoCard title="ISO 27001 Control to TTP Mapping (Filtered by Threat Profile)" description="This table maps specific ISO 27001 controls to relevant MITRE ATT&CK TTPs that are part of the organization's threat profile.">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">ISO Control</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Associated TTP (from Threat Profile)</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">TTP Detection Maturity</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Impact on Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                             {filteredIsoMappings.map(item => (
                                 <tr key={item.controlId + item.ttpId}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{item.controlName} ({item.controlId})</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.ttpName} ({item.ttpId})</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-brand-primary relative group">
                                        {item.maturity}%
                                        <div className="absolute left-0 bottom-full mb-2 w-48 z-10 hidden group-hover:block">
                                            <RuleBreakdownTooltip breakdown={item.ruleBreakdown} />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={item.impact === 'Improvement' ? 'text-brand-success' : 'text-brand-danger'}>{item.impact}</span>
                                        <div className="text-xs text-brand-muted">Potential with new rules</div>
                                    </td>
                                </tr>
                             ))}
                        </tbody>
                    </table>
                </div>
                 <Legend items={[{ term: 'TTP', definition: 'Tactic, Technique, and Procedure' }, { term: 'ISO', definition: 'International Organization for Standardization' }]} />
            </InfoCard>

            <InfoCard title="ISMS Critical Asset Risk Posture" description="This table provides a risk assessment of critical assets within the ISMS, detailing inherent and residual risks, associated threats, and detection coverage.">
                <div className="overflow-x-auto max-h-[40rem]">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                 <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Asset, Typology & Service Line</th>
                                 <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Inherent Risk (C-I-A)</th>
                                 <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Residual Risk (C-I-A)</th>
                                 <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Threats (Campaigns & TTPs)</th>
                                 <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Detection Coverage</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {threatIntelligenceData.ismsCriticalAssets.map(asset => (
                                <tr key={asset.name}>
                                    <td className="px-4 py-4 align-top whitespace-nowrap text-sm font-medium text-brand-secondary">
                                        {asset.name}
                                        <div className="text-xs text-brand-muted">{asset.typology}</div>
                                        <div className="text-xs text-brand-primary capitalize">{asset.serviceLine}</div>
                                    </td>
                                    <td className="px-4 py-4 align-top whitespace-nowrap text-sm">
                                        <span className={riskColorClass(asset.inherentRisk.c)}>C:{asset.inherentRisk.c}</span>, <span className={riskColorClass(asset.inherentRisk.i)}>I:{asset.inherentRisk.i}</span>, <span className={riskColorClass(asset.inherentRisk.a)}>A:{asset.inherentRisk.a}</span>
                                    </td>
                                     <td className="px-4 py-4 align-top whitespace-nowrap text-sm">
                                        <span className={riskColorClass(asset.residualRisk.c)}>C:{asset.residualRisk.c}</span>, <span className={riskColorClass(asset.residualRisk.i)}>I:{asset.residualRisk.i}</span>, <span className={riskColorClass(asset.residualRisk.a)}>A:{asset.residualRisk.a}</span>
                                    </td>
                                    <td className="px-4 py-4 align-top text-sm text-brand-muted max-w-xs">
                                        <div className="font-semibold text-brand-secondary">Campaigns:</div>
                                        {asset.campaigns.join(', ') || 'N/A'}
                                         <div className="font-semibold text-brand-secondary mt-1">TTPs:</div>
                                         {asset.ttps.join(', ') || 'N/A'}
                                    </td>
                                     <td className="px-4 py-4 align-top whitespace-nowrap text-sm text-brand-muted">
                                        <MaturityMeter activated={asset.detectionRules.activated} available={asset.detectionRules.available} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Legend items={[ { term: 'ISMS', definition: 'Information Security Management System' }, { term: 'C', definition: 'Confidentiality' }, { term: 'I', definition: 'Integrity' }, { term: 'A', definition: 'Availability' }, { term: 'TTP', definition: 'Tactic, Technique, and Procedure' } ]} />
            </InfoCard>
        </div>
    );
}

const ActionPlanTab: React.FC = () => (
    <div className="space-y-6">
        <InfoCard 
            title="Business Impact Analysis (BIA) Dataset"
            description="This table outlines critical business processes, their financial impact, and the required recovery times to ensure business continuity."
        >
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">#</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Business Process</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Application</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Financial Impact/hr</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">RTO</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">RPO</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Dependencies</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {resilienceData.biaProcessData.map(p => (
                            <tr key={p.id}>
                                <td className="px-4 py-4 text-sm text-brand-secondary">{p.id}</td>
                                <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{p.process}</td>
                                <td className="px-4 py-4 text-sm text-brand-muted">{p.application}</td>
                                <td className="px-4 py-4 text-sm text-brand-warning">${p.financialImpact.toLocaleString()}</td>
                                <td className="px-4 py-4 text-sm font-bold text-brand-primary">{p.rto}</td>
                                <td className="px-4 py-4 text-sm text-brand-primary">{p.rpo}</td>
                                <td className="px-4 py-4 text-sm text-brand-muted">{p.dependencies}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <Legend items={[ { term: 'BIA', definition: 'Business Impact Analysis' }, { term: 'RTO', definition: 'Recovery Time Objective' }, { term: 'RPO', definition: 'Recovery Point Objective' } ]} />
        </InfoCard>
        
        <InfoCard
            title="Recovery Time Objective Summary by Critical Application"
            description="This table summarizes the RTO and RPO for each core business service, highlighting their criticality and business value."
        >
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-border">
                     <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Service</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Platform / Cloud Provider</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">RTO</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">RPO</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Monthly Business Value</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Criticality</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {resilienceData.rtoSummaryData.map(s => (
                            <tr key={s.service}>
                                <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{s.service}</td>
                                <td className="px-4 py-4 text-sm text-brand-muted">{s.platform}</td>
                                <td className="px-4 py-4 text-sm font-bold text-brand-primary">{s.rto}</td>
                                <td className="px-4 py-4 text-sm text-brand-primary">{s.rpo}</td>
                                <td className="px-4 py-4 text-sm text-brand-success">{s.monthlyValue}</td>
                                <td className={`px-4 py-4 text-sm font-bold ${riskColorClass(s.criticality)}`}>{s.criticality}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <Legend items={[ { term: 'RTO', definition: 'Recovery Time Objective' }, { term: 'RPO', definition: 'Recovery Point Objective' } ]} />
        </InfoCard>

        <InfoCard title="Documentation Status" description="This table tracks the status and cost associated with developing and reviewing key ISMS policies and procedures.">
            <div className="overflow-x-auto max-h-[40rem]">
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg sticky top-0">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Document Name</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Type</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Status</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Construction Cost</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {threatIntelligenceData.documentationItems.map(item => (
                            <tr key={item.name}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{item.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.type}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                        item.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                        item.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-blue-100 text-blue-800'
                                    }`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">${item.cost.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </InfoCard>

        <InfoCard title="Third-Party Risk Management" description="This table shows the status of security analyses for key third-party providers, including their maturity scores and a summary of findings.">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-border">
                     <thead className="bg-brand-bg">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Provider</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Analysis Status</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Maturity Score</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Summary</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {threatIntelligenceData.providerAnalyses.map(p => (
                            <tr key={p.providerName}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{p.providerName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{p.status}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-brand-primary">{p.maturityScore}/100</td>
                                <td className="px-6 py-4 text-sm text-brand-muted max-w-md">{p.summary}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             <Legend items={[{ term: 'SaaS', definition: 'Software as a Service' }, { term: 'PCI-DSS', definition: 'Payment Card Industry Data Security Standard' }]} />
        </InfoCard>
    </div>
);

const BudgetImpactTab: React.FC = () => {
    const maintenance = threatIntelligenceData.ismsBudget.filter(i => i.category === 'Maintenance');
    const biaProjects = threatIntelligenceData.ismsBudget.filter(i => i.category === 'BIA');
    const gapProjects = threatIntelligenceData.ismsBudget.filter(i => i.category === 'GAP Analysis');

    const ecommerceRiskCost = threatIntelligenceData.riskTreatmentPlan.filter(p => p.serviceLine === 'e-commerce').reduce((sum, p) => sum + p.cost, 0);
    const ecommerceRuleCost = threatIntelligenceData.ruleDeploymentProjects.filter(p => p.serviceLine === 'e-commerce').reduce((sum, p) => sum + p.cost, 0);
    
    const callCenterRiskCost = threatIntelligenceData.riskTreatmentPlan.filter(p => p.serviceLine === 'call center').reduce((sum, p) => sum + p.cost, 0);
    const callCenterRuleCost = threatIntelligenceData.ruleDeploymentProjects.filter(p => p.serviceLine === 'call center').reduce((sum, p) => sum + p.cost, 0);

    const mobileAppRiskCost = threatIntelligenceData.riskTreatmentPlan.filter(p => p.serviceLine === 'mobile application').reduce((sum, p) => sum + p.cost, 0);
    const mobileAppRuleCost = threatIntelligenceData.ruleDeploymentProjects.filter(p => p.serviceLine === 'mobile application').reduce((sum, p) => sum + p.cost, 0);
    
    const serviceLineData = [
        { name: 'E-commerce', 'Risk Treatment Cost': ecommerceRiskCost, 'Rule Deployment Cost': ecommerceRuleCost, 'Potential Loss': 1000000 },
        { name: 'Call Center', 'Risk Treatment Cost': callCenterRiskCost, 'Rule Deployment Cost': callCenterRuleCost, 'Potential Loss': 2000000 },
        { name: 'Mobile Application', 'Risk Treatment Cost': mobileAppRiskCost, 'Rule Deployment Cost': mobileAppRuleCost, 'Potential Loss': 4000000 },
    ];
    
    const unavailabilityData = [
        { serviceLine: 'E-commerce', monthlyLoss: 1000000 },
        { serviceLine: 'Call Center', monthlyLoss: 2000000 },
        { serviceLine: 'Mobile Application', monthlyLoss: 4000000 },
    ].map(item => {
        const hourlyLoss = item.monthlyLoss / (30 * 24); 
        return {
            name: item.serviceLine,
            sevenHourLoss: hourlyLoss * 7,
            twentyFourHourLoss: hourlyLoss * 24,
            seventyTwoHourLoss: hourlyLoss * 72,
        };
    });


    return (
        <div className="space-y-6">
            <InfoCard title="ISMS Budget & Analysis Costs" description="This table provides a breakdown of the costs associated with ISMS maintenance, Business Impact Analysis (BIA), and vendor GAP analysis.">
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Budget Item</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Cost</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {maintenance.map(item => (
                                <tr key={item.item}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{item.item}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.status || 'Annual'}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">${item.cost.toLocaleString()}</td>
                                </tr>
                            ))}
                             <tr><td colSpan={3} className="px-6 py-2 bg-brand-bg font-semibold text-brand-secondary">Business Impact Analysis (BIA)</td></tr>
                             {biaProjects.map(item => (
                                <tr key={item.item}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary pl-8">{item.item}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.status}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">${item.cost.toLocaleString()}</td>
                                </tr>
                            ))}
                             <tr><td colSpan={3} className="px-6 py-2 bg-brand-bg font-semibold text-brand-secondary">Vendor GAP Analysis</td></tr>
                             {gapProjects.map(item => (
                                <tr key={item.item}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary pl-8">{item.item}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.status}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">${item.cost.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Legend items={[{ term: 'ISMS', definition: 'Information Security Management System' }, { term: 'BIA', definition: 'Business Impact Analysis' }, { term: 'GAP', definition: 'Gap Analysis' }]} />
            </InfoCard>

            <InfoCard title="Risk Treatment Plan" description="This plan outlines projects aimed at mitigating identified risks, including schedules, timelines, and associated costs.">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Project</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Service Line</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Schedule</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">End Date</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Hours</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Cost</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {threatIntelligenceData.riskTreatmentPlan.map(p => (
                                <tr key={p.projectName}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{p.projectName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted capitalize">{p.serviceLine}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{p.schedule}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{p.endDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{p.hours}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-primary font-semibold">${p.cost.toLocaleString()}</td>
                                </tr>
                            ))}
                             <tr className="bg-brand-bg">
                                <td colSpan={5} className="px-6 py-3 text-right font-bold text-brand-secondary">Total Risk Treatment Cost:</td>
                                <td className="px-6 py-3 font-bold text-brand-primary">${threatIntelligenceData.riskTreatmentPlan.reduce((acc, p) => acc + p.cost, 0).toLocaleString()}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                 <Legend items={[{ term: 'MFA', definition: 'Multi-Factor Authentication' }, { term: 'DLP', definition: 'Data Loss Prevention' }, { term: 'WAF', definition: 'Web Application Firewall' }]} />
            </InfoCard>

            <InfoCard title="Rule Deployment Project Plan" description="This plan details projects to deploy new detection rules on critical assets, including the rules to be activated, expected impact, deadlines, and costs.">
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Target Asset & OS</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Rules to Activate</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Expected Impact</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Deadline</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Cost</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {threatIntelligenceData.ruleDeploymentProjects.map(p => (
                                <tr key={p.assetName}>
                                    <td className="px-6 py-4 align-top whitespace-nowrap text-sm font-medium text-brand-secondary">
                                        {p.assetName}
                                        <div className="text-xs text-brand-muted">{p.os}</div>
                                    </td>
                                    <td className="px-6 py-4 align-top text-sm text-brand-muted max-w-xs">
                                        {p.rulesToActivate.crowdstrike.length > 0 && <div><span className="font-semibold text-brand-secondary">CrowdStrike:</span> <ul className="list-disc pl-5">{p.rulesToActivate.crowdstrike.map(r => <li key={r}>{r}</li>)}</ul></div>}
                                        {p.rulesToActivate.azureDefender.length > 0 && <div className="mt-1"><span className="font-semibold text-brand-secondary">Azure Defender:</span> <ul className="list-disc pl-5">{p.rulesToActivate.azureDefender.map(r => <li key={r}>{r}</li>)}</ul></div>}
                                        {p.rulesToActivate.googleSecops.length > 0 && <div className="mt-1"><span className="font-semibold text-brand-secondary">Google SecOps:</span> <ul className="list-disc pl-5">{p.rulesToActivate.googleSecops.map(r => <li key={r}>{r}</li>)}</ul></div>}
                                    </td>
                                    <td className={`px-6 py-4 align-top whitespace-nowrap text-sm font-bold ${riskColorClass(p.impact)}`}>{p.impact}</td>
                                    <td className="px-6 py-4 align-top whitespace-nowrap text-sm text-brand-muted">{p.deadline}</td>
                                    <td className="px-6 py-4 align-top whitespace-nowrap text-sm text-brand-muted">${p.cost.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Legend items={[{ term: 'OS', definition: 'Operating System' }, { term: 'IAM', definition: 'Identity and Access Management' }]} />
            </InfoCard>

            <InfoCard title="Service Line Financial Overview: Investments vs. Potential Loss" description="Each chart compares the cost of security projects against the potential monthly financial loss from a 24-hour service outage for that service line.">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {serviceLineData.map(service => (
                        <div key={service.name}>
                            <h4 className="text-center font-semibold text-brand-secondary mb-2">{service.name}</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart 
                                    data={[{ ...service }]}
                                    margin={{ top: 20, right: 10, left: 10, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                                    <XAxis dataKey="name" tick={{ fill: 'transparent' }} />
                                    <YAxis 
                                        scale="log" 
                                        domain={[1000, 'dataMax + 1000000']}
                                        allowDataOverflow={true} 
                                        tickFormatter={(tick) => {
                                            if (tick >= 1000000) return `$${tick / 1000000}M`;
                                            if (tick >= 1000) return `$${tick / 1000}K`;
                                            return `$${tick}`;
                                        }} 
                                        stroke="#8B949E" 
                                        tick={{ fill: '#8B949E', fontSize: 12 }}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }}
                                        formatter={(value) => `$${Number(value).toLocaleString()}`}
                                        cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                                    />
                                    <RechartsLegend wrapperStyle={{color: '#C9D1D9', paddingTop: '10px'}}/>
                                    <Bar dataKey="Risk Treatment Cost" fill="#58A6FF" />
                                    <Bar dataKey="Rule Deployment Cost" fill="#D29922" />
                                    <Bar dataKey="Potential Loss" fill="#F85149" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ))}
                </div>
            </InfoCard>

            <InfoCard title="Service Unavailability Financial Impact Breakdown" description="This table quantifies the potential financial loss for each core business service based on different outage durations.">
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Service Line</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Potential Loss (7 hours)</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Potential Loss (24 hours)</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Potential Loss (72 hours)</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {unavailabilityData.map(item => (
                                <tr key={item.name}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{item.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-warning">${item.sevenHourLoss.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-danger">${item.twentyFourHourLoss.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-brand-danger">${item.seventyTwoHourLoss.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </InfoCard>
        </div>
    );
};

const IsmsMaturity: React.FC = () => {
  const tabs = [
    { label: 'Data Analysis', content: <DataAnalysisTab /> },
    { label: 'Action Plan', content: <ActionPlanTab /> },
    { label: 'Budget Impact', content: <BudgetImpactTab /> },
  ];

  return (
    <div>
      <Breadcrumbs path={['Home', 'ISMS Maturity']} />
      <h1 className="text-2xl font-bold text-brand-secondary mb-2">ISMS Maturity</h1>
      <p className="text-brand-muted -mt-1 mb-6">This module provides a comprehensive overview of the Information Security Management System (ISMS) maturity, from compliance to budget.</p>
      <TabbedContent tabs={tabs} />
    </div>
  );
};

export default IsmsMaturity;
