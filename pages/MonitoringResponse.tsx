
import React, { useState, useMemo } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TabbedContent from '../components/TabbedContent';
import TrendChart from '../components/TrendChart';
import { socData, aiSocOptimizationAnalysis } from '../data/socData';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend as RechartsLegend, ResponsiveContainer, BarChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell, LineChart, ReferenceLine } from 'recharts';
import { resilienceData } from '../data/resilienceData';
import { threatIntelligenceData } from '../data/threatIntelligenceData';
import { IsmsCriticalAsset, SlaPerformanceMetric, SlaTargets, IncidentSeverityCount, AlertData, ImprovementCase } from '../types';


const Legend: React.FC<{ items: { term: string; definition: string }[] }> = ({ items }) => (
    <div className="mt-4 p-3 bg-brand-bg rounded-md text-xs text-brand-muted border border-brand-border">
        <strong className="text-brand-secondary block mb-2">Legend:</strong>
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

const MitreTacticCard: React.FC<{ tactic: string; percentage: number; covered: number; total: number; }> = ({ tactic, percentage, covered, total }) => {
    const color = percentage >= 75 ? 'bg-brand-success' : percentage >= 50 ? 'bg-brand-warning' : 'bg-brand-danger';
    return (
        <div className="bg-brand-surface border border-brand-border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
                <h4 className="text-sm font-semibold text-brand-secondary">{tactic}</h4>
                <span className={`text-sm font-bold ${percentage >= 75 ? 'text-brand-success' : percentage >= 50 ? 'text-brand-warning' : 'text-brand-danger'}`}>{percentage}%</span>
            </div>
            <div className="w-full bg-brand-bg rounded-full h-2.5">
                <div className={`${color} h-2.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
            </div>
            <p className="text-xs text-brand-muted text-right mt-1">{covered}/{total} TTPs covered</p>
        </div>
    );
};

const ComplexityBadge: React.FC<{ complexity: 'High' | 'Medium' | 'Low' }> = ({ complexity }) => {
    const colorClasses = {
        'High': 'bg-red-200 text-red-900',
        'Medium': 'bg-yellow-200 text-yellow-900',
        'Low': 'bg-green-200 text-green-900',
    };
    return (
        <span className={`px-2.5 py-0.5 inline-flex text-sm leading-5 font-bold rounded-full ${colorClasses[complexity]}`}>
            {complexity}
        </span>
    );
};


const DataAnalysisTab: React.FC = () => (
    <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {socData.metrics.map(metric => (
                 <div key={metric.name} className="bg-brand-surface border border-brand-border rounded-lg p-4 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">{metric.name}</h4>
                    <p className="text-2xl font-bold text-brand-primary mt-2">{metric.value}</p>
                 </div>
            ))}
        </div>

        <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-secondary mb-2">MITRE ATT&CK Coverage by Tactic</h3>
            <p className="text-sm text-brand-muted mb-4">This grid visualizes the percentage of MITRE ATT&CK Tactics, Techniques, and Procedures (TTPs) covered by current detection rules.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {socData.mitreCoverage.map(tactic => (
                    <MitreTacticCard 
                        key={tactic.tactic}
                        tactic={tactic.tactic}
                        percentage={tactic.percentage}
                        covered={tactic.coveredTtps}
                        total={tactic.totalTtps}
                    />
                ))}
            </div>
            <Legend items={[{ term: 'TTPs', definition: 'Tactics, Techniques, and Procedures' }]} />
        </div>

         <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-secondary mb-2">SLA Performance: Mean Time to Response (MTTR)</h3>
            <p className="text-sm text-brand-muted mb-4">This table shows the SOC's performance against Service Level Agreement (SLA) targets for incident response times by severity.</p>
             <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Severity</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Response Time</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Target</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Last Month</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">This Month</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {socData.slaMttrPerformance.map(item => (
                            <tr key={item.severity}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{item.severity}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.responseTime}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.resolutionTarget}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-success font-bold">{item.lastMonthPerformance}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-success font-bold">{item.currentMonthPerformance}</td>
                            </tr>
                        ))}
                        </tbody>
                </table>
            </div>
            <Legend items={[{ term: 'SLA', definition: 'Service Level Agreement' }, { term: 'MTTR', definition: 'Mean Time to Response' }]} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-brand-secondary mb-2">Alerts by Source & Severity</h3>
                <p className="text-sm text-brand-muted mb-4">This table breaks down the volume of security alerts generated by each log source, categorized by severity level.</p>
                 <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Source</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Critical</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">High</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Medium</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Low</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {socData.alertsBySource.map(item => (
                                <tr key={item.source}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{item.source}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-danger font-bold">{item.critical}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-warning">{item.high}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.medium}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.low}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
             <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-brand-secondary mb-2">High-Impact Incidents by Service Line</h3>
                <p className="text-sm text-brand-muted mb-4">This table lists the number of high-impact security incidents, such as ransomware or data exfiltration, affecting each core business service.</p>
                 <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Service Line</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Incident Type</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Count</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {socData.highImpactIncidents.map(item => (
                                <tr key={item.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary capitalize">{item.serviceLine}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.type}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-brand-primary">{item.count}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-secondary mb-2">High-Impact Incidents Trend</h3>
            <p className="text-sm text-brand-muted mb-4">This chart tracks the number of high-impact security incidents over the past six months to show the overall trend.</p>
            <TrendChart data={socData.incidentTrend} title="" lines={[{dataKey: 'value', name: 'Incidents', stroke: '#F85149'}]} />
        </div>
        

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-brand-secondary mb-2">Covered TTPs</h3>
                <p className="text-sm text-brand-muted mb-4">This table lists the MITRE ATT&CK TTPs for which the organization has active detection rules, use cases, and response playbooks.</p>
                 <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full divide-y divide-brand-border">
                         <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">TTP</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Detection Rules</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Use Cases</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Playbooks</th>
                            </tr>
                        </thead>
                         <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {socData.coveredTtps.map(ttp => (
                                <tr key={ttp.ttpId}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{ttp.ttp}<div className="text-xs text-brand-muted">{ttp.ttpId}</div></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{ttp.rules}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{ttp.useCases}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{ttp.playbooks}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Legend items={[{ term: 'TTP', definition: 'Tactic, Technique, and Procedure' }]} />
            </div>
            <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-brand-secondary mb-2">Uncovered TTPs</h3>
                <p className="text-sm text-brand-muted mb-4">This table lists high-priority TTPs for which the organization currently lacks sufficient detection or response capabilities.</p>
                 <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full divide-y divide-brand-border">
                         <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">TTP</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Inventory Rules</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Available Playbooks</th>
                            </tr>
                        </thead>
                         <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {socData.uncoveredTtps.map(ttp => (
                                <tr key={ttp.ttpId}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{ttp.ttp}<div className="text-xs text-brand-muted">{ttp.ttpId}</div></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{ttp.inventoryRules}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{ttp.playbooks}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <Legend items={[{ term: 'TTP', definition: 'Tactic, Technique, and Procedure' }]} />
            </div>
        </div>
    </div>
);

const ActionPlanTab: React.FC = () => (
     <div className="space-y-8">
        <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-secondary mb-2">Detection Rules to Deploy from UCM Repository</h3>
            <p className="text-sm text-brand-muted mb-4">This table identifies new detection rules available in the UCM repository that can be deployed to cover existing TTP gaps.</p>
            <div className="overflow-x-auto max-h-[40rem]">
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg sticky top-0">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Rule Name</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Target TTP</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Playbook to Develop</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {socData.actionPlan.rulesToDeploy.map(rule => (
                            <tr key={rule.name}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{rule.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{rule.ttp} ({rule.ttpId})</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-primary">{rule.playbookToDevelop}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <Legend items={[
                { term: 'UCM', definition: 'Use Case Management' },
                { term: 'TTP', definition: 'Tactic, Technique, and Procedure' },
                { term: 'PB', definition: 'Playbook' }
            ]} />
        </div>

        <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
             <h3 className="text-lg font-semibold text-brand-secondary mb-2">Available Detection Rules and Playbooks in the UCM Repository</h3>
             <p className="text-sm text-brand-muted mb-4">This section provides an inventory of available detection rules and response playbooks within the UCM, categorized by technology source.</p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {socData.actionPlan.availableAutomations.map(source => (
                     <div key={source.source} className="bg-brand-bg border border-brand-border rounded-lg p-4">
                         <h4 className="font-bold text-brand-primary mb-3">{source.source}</h4>
                         <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h5 className="text-sm font-semibold text-brand-secondary mb-2">Detection Rules ({source.rules.length})</h5>
                                <ul className="list-disc list-inside space-y-1 text-xs text-brand-muted max-h-32 overflow-y-auto">
                                    {source.rules.map(rule => <li key={rule.name}>{rule.name}</li>)}
                                </ul>
                            </div>
                             <div>
                                <h5 className="text-sm font-semibold text-brand-secondary mb-2">Playbooks ({source.playbooks.length})</h5>
                                <ul className="list-disc list-inside space-y-1 text-xs text-brand-muted max-h-32 overflow-y-auto">
                                    {source.playbooks.map(pb => <li key={pb.name}>{pb.name}</li>)}
                                </ul>
                            </div>
                         </div>
                     </div>
                 ))}
             </div>
             <Legend items={[{ term: 'UCM', definition: 'Use Case Management' }, { term: 'PB', definition: 'Playbook' }]} />
        </div>

        <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-secondary mb-2">New Use Cases for Deployment</h3>
            <p className="text-sm text-brand-muted mb-4">This table outlines new detection use cases available for deployment from the UCM repository, including estimated effort and cost for implementation.</p>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-border">
                     <thead className="bg-brand-bg">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Source</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Use Case Name</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Complexity</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Effort (Hours)</th>
                             <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Cost (@$150/hr)</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {socData.actionPlan.newUseCases.map(uc => (
                            <tr key={uc.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-primary">{uc.source}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-secondary">{uc.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm"><ComplexityBadge complexity={uc.complexity} /></td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{uc.effortHours}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">${uc.cost.toLocaleString()}</td>
                            </tr>
                        ))}
                        </tbody>
                </table>
            </div>
            <Legend items={[{ term: 'UCM', definition: 'Use Case Management' }]} />
        </div>
    </div>
);

const budgetTrendLines = [
    { dataKey: 'current', name: 'Current Spending', stroke: '#58A6FF' },
    { dataKey: 'projected', name: 'Projected Spending (New Logs)', stroke: '#D29922', strokeDasharray: '5 5' },
    { dataKey: 'useCaseCostPaloAlto', name: 'UC Costs (Palo Alto)', stroke: '#3FB950', strokeDasharray: '3 7' },
    { dataKey: 'useCaseCostAzure', name: 'UC Costs (Azure)', stroke: '#A371F7', strokeDasharray: '3 7' },
    { dataKey: 'useCaseCostAwsCT', name: 'UC Costs (AWS CT)', stroke: '#4BC0C0', strokeDasharray: '3 7' },
    { dataKey: 'useCaseCostAwsCW', name: 'UC Costs (AWS CW)', stroke: '#F85149', strokeDasharray: '3 7' },
];

interface ServiceLineConsumptionLineConfig {
    yAxisId: "left" | "right";
    type: 'monotone';
    dataKey: string;
    name: string;
    stroke: string;
}

const serviceLineConsumptionLines: ServiceLineConsumptionLineConfig[] = [
    { yAxisId: "left", type: "monotone", dataKey: "ecommerceCost", name: "E-commerce Cost", stroke: "#58A6FF" },
    { yAxisId: "left", type: "monotone", dataKey: "callCenterCost", name: "Call Center Cost", stroke: "#3FB950" },
    { yAxisId: "left", type: "monotone", dataKey: "mobileAppCost", name: "Mobile App Cost", stroke: "#D29922" },
];

const serviceLineConsumptionBars = [
    { yAxisId: "right", dataKey: "ecommerceVolume", name: "E-commerce Volume (GB)", fill: "rgba(88, 166, 255, 0.5)" },
    { yAxisId: "right", dataKey: "callCenterVolume", name: "Call Center Volume (GB)", fill: "rgba(63, 185, 80, 0.5)" },
    { yAxisId: "right", dataKey: "mobileAppVolume", name: "Mobile App Volume (GB)", fill: "rgba(210, 153, 34, 0.5)" },
];

const BudgetImpactTab: React.FC = () => {
    const [isSocOptimized, setIsSocOptimized] = useState(false);
    
    const totalTraditionalCost = aiSocOptimizationAnalysis.optimizations.reduce((sum, item) => sum + item.traditionalSocCost, 0);
    const totalOptimizedCost = aiSocOptimizationAnalysis.optimizations.reduce((sum, item) => sum + item.optimizedSocCost, 0);
    const totalSavings = totalTraditionalCost - totalOptimizedCost;

    const costSources = [
      { name: 'CrowdStrike', color: '#58A6FF' },
      { name: 'Cloudflare', color: '#3FB950' },
      { name: 'AWS', color: '#D29922' },
      { name: 'Office 35', color: '#F85149' },
      { name: 'Zscaler', color: '#A371F7' },
      { name: 'Okta', color: '#00C49F' },
    ];
    return (
    <div className="space-y-6">
        <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
            <h4 className="text-brand-muted text-sm font-semibold uppercase mb-2">Annual SOC Budget</h4>
            <p className="text-xs text-brand-muted mb-4">This is the total allocated annual budget for all Security Operations Center (SOC) activities.</p>
            <p className="text-4xl font-bold text-brand-primary mt-2">${socData.annualBudget.toLocaleString()}</p>
        </div>

       

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-brand-secondary mb-2">Data Volume Ingested (GB)</h3>
                <p className="text-sm text-brand-muted mb-4">This table shows the volume of log data ingested into the SIEM from each source, measured in Gigabytes (GB).</p>
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-brand-border">
                         <thead className="bg-brand-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Source</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Volume (GB)</th>
                            </tr>
                        </thead>
                         <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {socData.dataVolumes.map(item => (
                                <tr key={item.source}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{item.source}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.volume.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <Legend items={[{ term: 'GB', definition: 'Gigabytes' }]} />
            </div>
            <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-brand-secondary mb-2">Monthly Cost Trend by Source (Google SecOps SIEM)</h3>
                <p className="text-sm text-brand-muted mb-4">This chart breaks down the monthly SIEM costs attributed to each log source, showing spending trends over time.</p>
                 <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <BarChart data={socData.costBreakdownTrend} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                            <XAxis dataKey="month" stroke="#8B949E" />
                            <YAxis stroke="#8B949E" tickFormatter={(value) => `$${Number(value) / 1000}k`} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D', color: '#C9D1D9' }}
                                formatter={(value) => `$${Number(value).toLocaleString()}`}
                                cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                            />
                            <RechartsLegend wrapperStyle={{ color: '#C9D1D9' }} />
                            {costSources.map(source => (
                                <Bar key={source.name} dataKey={source.name} stackId="a" fill={source.color} name={source.name} />
                            ))}
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                 <Legend items={[{ term: 'SIEM', definition: 'Security Information and Event Management' }]} />
            </div>
        </div>
         <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
             <h3 className="text-lg font-semibold text-brand-secondary mb-2">Projected Cost for New Log Sources</h3>
             <p className="text-sm text-brand-muted mb-4">This table estimates the additional monthly costs associated with ingesting data from new, proposed log sources.</p>
             <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Source</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Events</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Projected GB/Day</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Projected Cost/Month</th>
                        </tr>
                    </thead>
                     <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {socData.newLogSources.map(item => (
                            <tr key={item.source}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{item.source}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.events}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{item.projectedGB}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">${item.projectedCost.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             <Legend items={[{ term: 'GB', definition: 'Gigabytes' }]} />
        </div>

        <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-secondary mb-2 text-center">TTP Coverage Improvement with New Use Cases</h3>
            <p className="text-sm text-brand-muted mb-4 text-center">This chart shows the number of currently uncovered TTPs per MITRE tactic and the expected improvement from deploying new use cases.</p>
            <div style={{ width: '100%', height: 400 }}>
                <ResponsiveContainer>
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={socData.ttpCoverageSpiralData}>
                        <PolarGrid stroke="#30363D" />
                        <PolarAngleAxis dataKey="tactic" tick={{ fill: '#8B949E', fontSize: 12 }} />
                        <PolarRadiusAxis angle={45} domain={[0, 'dataMax + 2']} tick={{ fill: '#8B949E', fontSize: 10 }} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#161B22',
                                borderColor: '#30363D',
                                color: '#C9D1D9'
                            }}
                        />
                        <RechartsLegend wrapperStyle={{ color: '#C9D1D9', paddingTop: '20px' }} />
                        <Radar name="Currently Uncovered TTPs" dataKey="uncovered" stroke="#F85149" fill="#F85149" fillOpacity={0.6} />
                        <Radar name="Newly Covered by Action Plan" dataKey="newlyCovered" stroke="#3FB950" fill="#3FB950" fillOpacity={0.7} />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
            <Legend items={[{ term: 'TTP', definition: 'Tactic, Technique, and Procedure' }]} />
        </div>

        <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-secondary mb-2">Budget/Spending Trend (incl. Projections)</h3>
            <p className="text-sm text-brand-muted mb-4">This chart visualizes the SOC budget, including current spending, projected costs for new logs, and the estimated costs for deploying new use cases.</p>
            <TrendChart 
                data={socData.budgetTrend} 
                title="" 
                lines={budgetTrendLines}
            />
            <Legend items={[{ term: 'UC', definition: 'Use Case' }, { term: 'CT', definition: 'CloudTrail' }, { term: 'CW', definition: 'CloudWatch' }]} />
        </div>
        

        <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-secondary mb-2">Budget & Data Volume Consumption by Service Line</h3>
            <p className="text-sm text-brand-muted mb-4">This chart compares data ingestion volume with the associated SIEM costs for each core service line over time.</p>
            <div style={{ width: '100%', height: 350 }}>
                <ResponsiveContainer>
                    <ComposedChart
                        data={socData.serviceLineConsumption}
                        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis dataKey="month" stroke="#8B949E" />
                        <YAxis yAxisId="left" orientation="left" stroke="#8B949E" label={{ value: 'Cost ($)', angle: -90, position: 'insideLeft', fill: '#8B949E' }} />
                        <YAxis yAxisId="right" orientation="right" stroke="#8B949E" label={{ value: 'Volume (GB)', angle: 90, position: 'insideRight', fill: '#8B949E' }} />
                        <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }} />
                        <RechartsLegend wrapperStyle={{ color: '#C9D1D9', paddingTop: '20px' }} />
                        
                        {serviceLineConsumptionBars.map(bar => <Bar key={bar.dataKey} {...bar} />)}
                        {serviceLineConsumptionLines.map(line => <Line key={line.dataKey} {...line} />)}
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
            <Legend items={[{ term: 'SIEM', definition: 'Security Information and Event Management' }, { term: 'GB', definition: 'Gigabytes' }]} />
        </div>
        
        <div className="bg-brand-surface border border-brand-border rounded-lg p-6 mt-6">
            <h3 className="text-xl font-semibold text-brand-secondary mb-2 text-center">AI-Driven SOC Budget Optimization</h3>
            <p className="text-sm text-brand-muted mb-4 text-center">This section simulates the potential cost savings by leveraging an AI agent to automate Tier 1 triage and response playbook generation.</p>
            <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-grow">
                    <h4 className="text-md font-semibold text-brand-secondary">{aiSocOptimizationAnalysis.agentName}</h4>
                    <p className="text-sm text-brand-muted mt-2">{aiSocOptimizationAnalysis.agentDescription}</p>
                </div>
                <button
                onClick={() => setIsSocOptimized(!isSocOptimized)}
                className="bg-brand-primary text-brand-bg font-bold py-2 px-4 rounded-lg hover:bg-blue-400 transition-colors flex-shrink-0"
                >
                {isSocOptimized ? 'Hide Simulation' : 'Simulate AI-Powered Cost Reduction'}
                </button>
            </div>

            {isSocOptimized && (
                <div className="mt-6 animate-fade-in">
                <h4 className="font-semibold text-brand-secondary mb-4 text-center">Projected Monthly SOC Service Cost Reduction for New Log Sources</h4>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-brand-bg">
                            <tr>
                            <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Log Source</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Traditional SOC Cost</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">AI-Powered SOC Cost</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Monthly Savings</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Justification</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-border">
                            {aiSocOptimizationAnalysis.optimizations.map(item => (
                            <tr key={item.id}>
                                <td className="px-4 py-3 text-sm font-medium text-brand-secondary">{item.logSource}</td>
                                <td className="px-4 py-3 text-sm text-brand-muted">${item.traditionalSocCost.toLocaleString()}</td>
                                <td className="px-4 py-3 text-sm font-bold text-brand-primary">${item.optimizedSocCost.toLocaleString()}</td>
                                <td className="px-4 py-3 text-sm font-bold text-brand-success">${(item.traditionalSocCost - item.optimizedSocCost).toLocaleString()} ({item.aiReductionPercent}%)</td>
                                <td className="px-4 py-3 text-sm text-brand-muted max-w-sm">{item.justification}</td>
                            </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="bg-brand-bg border-t-2 border-brand-border">
                            <td className="px-4 py-3 text-sm font-bold text-brand-secondary text-right">Totals:</td>
                            <td className="px-4 py-3 text-sm font-bold text-brand-muted">${totalTraditionalCost.toLocaleString()}</td>
                            <td className="px-4 py-3 text-sm font-bold text-brand-primary">${totalOptimizedCost.toLocaleString()}</td>
                            <td className="px-4 py-3 text-sm font-bold text-brand-success">${totalSavings.toLocaleString()}</td>
                            <td></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
                 <Legend items={[
                    { term: 'SOC', definition: 'Security Operations Center' },
                    { term: 'AI', definition: 'Artificial Intelligence' },
                    { term: 'SOAR', definition: 'Security Orchestration, Automation, and Response' },
                ]} />
                </div>
            )}
        </div>

    </div>
);
}

const ResourcesOptimizationTab: React.FC = () => {
    const { analystPerformance, resourceOptimizationTrend, resourceOptimizationSummary } = socData;

    const [timePeriod, setTimePeriod] = useState('Last 6 Months');
    const [team, setTeam] = useState('All');

    const filteredAnalysts = useMemo(() => {
        if (team === 'All') {
            return analystPerformance;
        }
        return analystPerformance.filter(analyst => analyst.team === team);
    }, [team, analystPerformance]);

    const averageCases = filteredAnalysts.length > 0
        ? filteredAnalysts.reduce((acc, curr) => acc + curr.casesHandled, 0) / filteredAnalysts.length
        : 0;

    const topAnalysts = filteredAnalysts
        .filter(a => a.casesHandled > averageCases)
        .sort((a, b) => b.casesHandled - a.casesHandled)
        .slice(0, 10);

    const automationData = [
        { name: 'Agent Handled', value: 100 - resourceOptimizationSummary.automationPercentage },
        { name: 'Automated', value: resourceOptimizationSummary.automationPercentage },
    ];
    const COLORS = ['#58A6FF', '#3FB950'];

    const caseTrendLines = [
        { dataKey: 'agentCases', name: 'Agent Cases', stroke: '#58A6FF' },
        { dataKey: 'automatedCases', name: 'Automated Cases', stroke: '#3FB950' },
    ];

    return (
        <div className="space-y-6">
            <div className="bg-brand-surface border border-brand-border rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4">
                    <div>
                        <label htmlFor="team-filter" className="text-sm text-brand-muted mr-2">Team:</label>
                        <select 
                            id="team-filter" 
                            className="bg-brand-bg border border-brand-border rounded-md py-1 px-2 text-sm text-brand-secondary focus:ring-brand-primary focus:border-brand-primary"
                            value={team}
                            onChange={(e) => setTeam(e.target.value)}
                        >
                            <option>All</option>
                            <option>Tier 1</option>
                            <option>Tier 2</option>
                            <option>Threat Hunting</option>
                        </select>
                    </div>
                     <div>
                        <label htmlFor="time-filter" className="text-sm text-brand-muted mr-2">Time Period:</label>
                        <select 
                            id="time-filter" 
                            className="bg-brand-bg border border-brand-border rounded-md py-1 px-2 text-sm text-brand-secondary focus:ring-brand-primary focus:border-brand-primary"
                            value={timePeriod}
                            onChange={(e) => setTimePeriod(e.target.value)}
                        >
                            <option>Last 6 Months</option>
                            <option>Last 3 Months</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="bg-brand-bg border border-brand-border rounded-md py-1 px-3 text-sm text-brand-secondary hover:bg-brand-border transition-colors">Export CSV</button>
                    <button className="bg-brand-bg border border-brand-border rounded-md py-1 px-3 text-sm text-brand-secondary hover:bg-brand-border transition-colors">Export PDF</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center flex flex-col justify-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Avg. Cases Per Analyst</h4>
                    <p className="text-4xl font-bold text-brand-primary my-2">{resourceOptimizationSummary.averageCasesPerAnalyst}</p>
                    <p className="text-xs text-brand-muted">(Last 6 Months)</p>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 col-span-2">
                    <h4 className="text-brand-muted text-center text-sm font-semibold mb-2">Automation Rate (Last Month)</h4>
                     <ResponsiveContainer width="100%" height={120}>
                        <PieChart>
                            <Pie data={automationData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={55} fill="#8884d8" paddingAngle={5}>
                                {automationData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }} formatter={(value: number) => `${value.toFixed(0)}%`} />
                            <RechartsLegend iconSize={10} wrapperStyle={{fontSize: '12px', color: '#C9D1D9'}} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
            
            <TrendChart
                title="Automation vs. Agent Case Trend"
                data={resourceOptimizationTrend}
                lines={caseTrendLines}
            />

            <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-brand-secondary mb-4">Top 10 Analyst Performance (Above Average)</h3>
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-brand-border">
                        <thead className="bg-brand-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Rank</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Analyst</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Cases Handled</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Detection Accuracy</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase tracking-wider">Avg. Resolution Time (min)</th>
                            </tr>
                        </thead>
                        <tbody className="bg-brand-surface divide-y divide-brand-border">
                            {topAnalysts.map((analyst, index) => (
                                <tr key={analyst.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-brand-primary">{index + 1}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-secondary">{analyst.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{analyst.casesHandled}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-success">{analyst.detectionAccuracy.toFixed(1)}%</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">{analyst.avgResolutionTime}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- Effectiveness Tab Components ---
const EffectivenessLegend: React.FC<{ items: { term: string; definition: string }[], title?: string }> = ({ items, title = "Legend" }) => (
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

const EffectivenessInfoCard: React.FC<{ title: string; children: React.ReactNode; description?: string }> = ({ title, children, description }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 animate-fade-in">
        <h3 className="text-lg font-semibold text-brand-secondary mb-2">{title}</h3>
        {description && <p className="text-sm text-brand-muted mb-4">{description}</p>}
        <div className="overflow-x-auto">
            {children}
        </div>
    </div>
);

const EffectivenessMaturityMeter: React.FC<{ activated: number; available: number }> = ({ activated, available }) => {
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

const effectivenessRiskColorClass = (risk: 'High' | 'Medium' | 'Low' | 'Critical' | string | undefined) => {
    switch (risk) {
        case 'Critical': return 'text-brand-danger font-bold animate-pulse';
        case 'High': return 'text-brand-danger font-bold';
        case 'Medium': return 'text-brand-warning';
        case 'Low': return 'text-brand-success';
        default: return 'text-brand-muted';
    }
};

const SlaMetricsDashboard: React.FC<{
    slaPerformanceData: SlaPerformanceMetric[],
    slaTargets: SlaTargets,
    incidentSeverityData: IncidentSeverityCount[]
}> = ({ slaPerformanceData, slaTargets, incidentSeverityData }) => {

    const totalReceived = slaPerformanceData.reduce((sum, item) => sum + item.receivedCases, 0);
    const totalReopened = slaPerformanceData.reduce((sum, item) => sum + item.reopenedCases, 0);
    const totalCasesOver7d = slaPerformanceData.reduce((sum, item) => sum + item.casesGreaterThan7d, 0);
    const totalImportant = slaPerformanceData.reduce((sum, item) => sum + item.importantCases, 0);
    const totalMitigation = slaPerformanceData.reduce((sum, item) => sum + item.mitigationActions, 0);
    const avgFpRatio = slaPerformanceData.length > 0 ? slaPerformanceData.reduce((sum, item) => sum + parseFloat(item.fpRatio), 0) / slaPerformanceData.length : 0;

    const summaryMetrics = [
        { title: 'Received Cases', value: totalReceived.toLocaleString() },
        { title: 'Reopened Cases', value: totalReopened.toLocaleString() },
        { title: 'Cases > 7 Days', value: totalCasesOver7d.toLocaleString() },
        { title: 'Important Cases', value: totalImportant.toLocaleString() },
        { title: 'Mitigation Actions', value: totalMitigation.toLocaleString() },
        { title: 'Avg. False Positive Ratio', value: `${avgFpRatio.toFixed(1)}%` },
    ];

    const kpiTrendLines = [
        { dataKey: 'mttd', name: 'MTTD (min)', stroke: '#58A6FF' },
        { dataKey: 'mtta', name: 'MTTA (min)', stroke: '#3FB950' },
        { dataKey: 'mttn', name: 'MTTN (min)', stroke: '#D29922' },
        { dataKey: 'mttr', name: 'MTTR (min)', stroke: '#F85149' },
    ];

    const severityColors: { [key: string]: string } = {
        'Critical': '#F85149',
        'High': '#D29922',
        'Medium': '#58A6FF',
        'Low': '#8B949E'
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-brand-secondary mb-2">SLA & Case Management Metrics (Monthly Overview)</h2>
            <p className="text-sm text-brand-muted -mt-1 mb-4">This section provides a detailed breakdown of monthly SLA performance, case volumes, and incident severity for this critical application.</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {summaryMetrics.map(metric => (
                    <div key={metric.title} className="bg-brand-surface border border-brand-border rounded-lg p-4 text-center">
                        <h4 className="text-brand-muted text-sm font-semibold">{metric.title}</h4>
                        <p className="text-3xl font-bold text-brand-primary mt-2">{metric.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <EffectivenessInfoCard 
                    title="SLA & SLO Tracking (MTTD, MTTA, MTTN, MTTR)"
                    description="This chart tracks key response time metrics against their defined SLA targets, visualizing the SOC's performance over time."
                >
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={slaPerformanceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                            <XAxis dataKey="date" stroke="#8B949E" tickFormatter={(d) => d.substring(5)} />
                            <YAxis stroke="#8B949E" label={{ value: 'Minutes', angle: -90, position: 'insideLeft', fill: '#8B949E' }} />
                            <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }} />
                            <RechartsLegend wrapperStyle={{color: '#C9D1D9'}}/>
                            {kpiTrendLines.map(line => <Line key={line.dataKey} type="monotone" {...line} />)}
                            <ReferenceLine y={slaTargets.mttd} label={{ value: 'MTTD SLA', fill: '#58A6FF', position: 'insideTopLeft' }} stroke="#58A6FF" strokeDasharray="3 3" />
                            <ReferenceLine y={slaTargets.mtta} label={{ value: 'MTTA SLA', fill: '#3FB950', position: 'insideTopLeft' }} stroke="#3FB950" strokeDasharray="3 3" />
                            <ReferenceLine y={slaTargets.mttn} label={{ value: 'MTTN SLA', fill: '#D29922', position: 'insideTopLeft' }} stroke="#D29922" strokeDasharray="3 3" />
                            <ReferenceLine y={slaTargets.mttr} label={{ value: 'MTTR SLA', fill: '#F85149', position: 'insideTopLeft' }} stroke="#F85149" strokeDasharray="3 3" />
                        </LineChart>
                    </ResponsiveContainer>
                    <EffectivenessLegend items={[ { term: 'SLA', definition: 'Service Level Agreement' }, { term: 'SLO', definition: 'Service Level Objective' }, { term: 'MTTD', definition: 'Mean Time to Detect' }, { term: 'MTTA', definition: 'Mean Time to Acknowledge' }, { term: 'MTTN', definition: 'Mean Time to Notify' }, { term: 'MTTR', definition: 'Mean Time to Resolve' } ]} />
                </EffectivenessInfoCard>

                <EffectivenessInfoCard 
                    title="Important Cases by Severity"
                    description="This chart shows the count of important cases categorized by severity, from Low to Critical, to highlight the risk landscape."
                >
                     <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={incidentSeverityData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                            <XAxis dataKey="severity" stroke="#8B949E" />
                            <YAxis stroke="#8B949E" />
                            <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }} cursor={{fill: 'rgba(139, 148, 158, 0.1)'}} />
                            <Bar dataKey="count" name="Case Count">
                                {incidentSeverityData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={severityColors[entry.severity]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </EffectivenessInfoCard>
            </div>
            
            <EffectivenessInfoCard 
                title="Daily Performance Metrics"
                description="This table provides a day-by-day breakdown of all SLA and case management metrics for granular performance analysis."
            >
                 <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-2 py-2 text-left text-xs font-medium text-brand-muted uppercase">Date</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-brand-muted uppercase">MTTD</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-brand-muted uppercase">MTTA</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-brand-muted uppercase">MTTN</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-brand-muted uppercase">MTTR</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-brand-muted uppercase">Received</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-brand-muted uppercase">FP Ratio</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-brand-muted uppercase">Reopened</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-brand-muted uppercase">Cases &gt;7d</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {slaPerformanceData.map(item => (
                            <tr key={item.date}>
                                <td className="px-2 py-2 text-sm text-brand-secondary">{item.date}</td>
                                <td className="px-2 py-2 text-sm text-brand-muted">{item.mttd}</td>
                                <td className="px-2 py-2 text-sm text-brand-muted">{item.mtta}</td>
                                <td className="px-2 py-2 text-sm text-brand-muted">{item.mttn}</td>
                                <td className="px-2 py-2 text-sm text-brand-muted">{item.mttr}</td>
                                <td className="px-2 py-2 text-sm text-brand-muted">{item.receivedCases}</td>
                                <td className="px-2 py-2 text-sm text-brand-muted">{item.fpRatio}</td>
                                <td className="px-2 py-2 text-sm text-brand-muted">{item.reopenedCases}</td>
                                <td className="px-2 py-2 text-sm text-brand-muted">{item.casesGreaterThan7d}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <EffectivenessLegend items={[ { term: 'MTTD', definition: 'Mean Time to Detect' }, { term: 'MTTA', definition: 'Mean Time to Acknowledge' }, { term: 'MTTN', definition: 'Mean Time to Notify' }, { term: 'MTTR', definition: 'Mean Time to Resolve' }, { term: 'FP Ratio', definition: 'False Positive Ratio' }, { term: 'Cases >7d', definition: 'Cases open for more than 7 days' } ]} />
            </EffectivenessInfoCard>
        </div>
    );
};

const BiaSlaSummaryDashboard: React.FC = () => {
    const { ecommerce, callCenter, mobileApp } = resilienceData;
    const allData = [
        { name: 'E-commerce', ...ecommerce },
        { name: 'Call Center', ...callCenter },
        { name: 'Mobile App', ...mobileApp },
    ];

    const totalReceived = allData.reduce((sum, service) => sum + service.slaPerformance.reduce((s, i) => s + i.receivedCases, 0), 0);
    const totalReopened = allData.reduce((sum, service) => sum + service.slaPerformance.reduce((s, i) => s + i.reopenedCases, 0), 0);
    const totalImportant = allData.reduce((sum, service) => sum + service.slaPerformance.reduce((s, i) => s + i.importantCases, 0), 0);

    const summaryMetrics = [
        { title: 'Total Received Cases', value: totalReceived.toLocaleString() },
        { title: 'Total Reopened Cases', value: totalReopened.toLocaleString() },
        { title: 'Total Important Cases', value: totalImportant.toLocaleString() },
    ];

    const comparisonData = allData.map(service => {
        const avgMttr = service.slaPerformance.reduce((sum, item) => sum + item.mttr, 0) / service.slaPerformance.length;
        const totalCases = service.slaPerformance.reduce((sum, item) => sum + item.receivedCases, 0);
        const fpRatio = service.slaPerformance.reduce((sum, item) => sum + parseFloat(item.fpRatio), 0) / service.slaPerformance.length;
        return { name: service.name, 'Avg MTTR (min)': avgMttr, 'Total Cases': totalCases, 'Avg FP Ratio (%)': fpRatio };
    });

    return (
        <div className="mt-8 pt-8 border-t-2 border-brand-border space-y-6">
            <h2 className="text-xl font-bold text-brand-secondary mb-2">Aggregated SLA & Case Management Summary</h2>
            <p className="text-sm text-brand-muted -mt-1 mb-4">This section provides an aggregated view of SLA performance and case management metrics across all critical business services.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {summaryMetrics.map(metric => (
                     <div key={metric.title} className="bg-brand-surface border border-brand-border rounded-lg p-4 text-center">
                        <h4 className="text-brand-muted text-sm font-semibold">{metric.title}</h4>
                        <p className="text-3xl font-bold text-brand-primary mt-2">{metric.value}</p>
                    </div>
                ))}
            </div>
            <EffectivenessInfoCard 
                title="Performance Comparison by Critical Application"
                description="This chart compares key performance metrics like average MTTR, total case volume, and false positive ratios across the different critical applications."
            >
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis dataKey="name" stroke="#8B949E" />
                        <YAxis yAxisId="left" orientation="left" stroke="#F85149" label={{ value: 'Minutes', angle: -90, position: 'insideLeft', fill: '#F85149' }} />
                        <YAxis yAxisId="right" orientation="right" stroke="#58A6FF" label={{ value: 'Count / %', angle: 90, position: 'insideRight', fill: '#58A6FF' }} />
                        <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }} />
                        <RechartsLegend wrapperStyle={{color: '#C9D1D9'}}/>
                        <Bar yAxisId="left" dataKey="Avg MTTR (min)" fill="#F85149" />
                        <Bar yAxisId="right" dataKey="Total Cases" fill="#58A6FF" />
                        <Bar yAxisId="right" dataKey="Avg FP Ratio (%)" fill="#3FB950" />
                    </BarChart>
                </ResponsiveContainer>
                <EffectivenessLegend items={[ { term: 'Avg MTTR', definition: 'Average Mean Time to Resolve' }, { term: 'FP Ratio', definition: 'False Positive Ratio' } ]} />
            </EffectivenessInfoCard>
        </div>
    );
}

const MdrEffectivenessTab: React.FC = () => {
    const [showAnalysis, setShowAnalysis] = useState(false);
    const servicesDataForChart = [
        { name: 'E-commerce', data: resilienceData.ecommerce.weeklyCaseTrend },
        { name: 'Call Center', data: resilienceData.callCenter.weeklyCaseTrend },
        { name: 'Mobile Application', data: resilienceData.mobileApp.weeklyCaseTrend },
    ];

    return (
    <div className="space-y-6">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {servicesDataForChart.map(service => (
                <EffectivenessInfoCard 
                    key={service.name} 
                    title={`Weekly MTTR Trend: ${service.name}`}
                    description="This chart shows the trend of resolved cases and Mean Time to Resolve (MTTR) over the last week, comparing actual performance with AI-projected improvements."
                >
                     <ResponsiveContainer width="100%" height={250}>
                        <ComposedChart data={service.data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                            <XAxis dataKey="day" stroke="#8B949E" fontSize={12} />
                            <YAxis yAxisId="left" orientation="left" stroke="#8B949E" label={{ value: 'Hours', angle: -90, position: 'insideLeft', fill: '#8B949E' }} />
                            <YAxis yAxisId="right" orientation="right" stroke="#8B949E" label={{ value: 'Cases', angle: 90, position: 'insideRight', fill: '#8B949E' }} />
                            <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }} />
                            <RechartsLegend wrapperStyle={{color: '#C9D1D9', fontSize: '12px'}}/>
                            <Bar yAxisId="right" dataKey="resolvedCases" name="Resolved Cases" fill="rgba(88, 166, 255, 0.5)" />
                            <Line yAxisId="left" type="monotone" dataKey="avgMttr" name="Actual MTTR" stroke="#F85149" strokeWidth={2} />
                            <Line yAxisId="left" type="monotone" dataKey="potentialMttrWithAI" name="Potential MTTR w/ AI" stroke="#3FB950" strokeDasharray="5 5" strokeWidth={2} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </EffectivenessInfoCard>
            ))}
        </div>

        <EffectivenessInfoCard 
            title="AI-Driven Automation Project Plan"
            description="This action plan details specific alerts to be automated, the corresponding playbooks, and the threat actor TTPs they mitigate to improve response times."
        >
             <table className="min-w-full divide-y divide-brand-border">
                <thead className="bg-brand-bg">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Alert Type</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Service</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">TTP</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Playbook to Develop</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Description</th>
                    </tr>
                </thead>
                <tbody className="bg-brand-surface divide-y divide-brand-border">
                    {resilienceData.aiActionPlan.map(p => (
                        <tr key={p.id}>
                            <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{p.alertTitle}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{p.affectedService}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted">{p.ttpName} ({p.ttpId})</td>
                            <td className="px-4 py-4 text-sm text-brand-primary">{p.playbookName}</td>
                            <td className="px-4 py-4 text-sm text-brand-muted max-w-md">{p.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <EffectivenessLegend items={[{ term: 'TTP', definition: 'Tactic, Technique, and Procedure' }, { term: 'PB', definition: 'Playbook' }]} />
        </EffectivenessInfoCard>

        <EffectivenessInfoCard 
            title="AI Agent: MDR Efficiency & Financial Impact Analysis"
            description="This AI-powered analysis compares the daily financial risk of each service against the cost of security operations, demonstrating the ROI of the MDR service."
        >
            <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-grow">
                    <h4 className="text-md font-semibold text-brand-secondary">{resilienceData.aiMdrEfficiencyAnalysis.agentName}</h4>
                    <p className="text-sm text-brand-muted mt-2">{resilienceData.aiMdrEfficiencyAnalysis.description}</p>
                </div>
                <button
                    onClick={() => setShowAnalysis(!showAnalysis)}
                    className="bg-brand-primary text-brand-bg font-bold py-2 px-4 rounded-lg hover:bg-blue-400 transition-colors flex-shrink-0"
                >
                    {showAnalysis ? 'Hide Analysis' : 'Run Financial Impact Analysis'}
                </button>
            </div>
            {showAnalysis && (
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
                    {resilienceData.aiMdrEfficiencyAnalysis.analysis.map(item => (
                        <div key={item.serviceName} className="bg-brand-bg border border-brand-border rounded-lg p-4 space-y-3">
                            <h5 className="font-bold text-brand-primary text-center">{item.serviceName}</h5>
                             <div className="text-center border-b border-brand-border pb-3">
                                <p className="text-xs text-brand-muted uppercase">Potential Daily Financial Loss</p>
                                <p className="text-2xl font-bold text-brand-danger">${item.potentialDailyLoss.toLocaleString()}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div>
                                    <p className="text-xs text-brand-muted uppercase">Daily MDR Cost</p>
                                    <p className="text-lg font-semibold text-brand-secondary">${item.dailyMdrCost.toLocaleString()}</p>
                                </div>
                                 <div>
                                    <p className="text-xs text-brand-muted uppercase">Improvement Projects Cost</p>
                                    <p className="text-lg font-semibold text-brand-secondary">${item.totalImprovementProjectCost.toLocaleString()}</p>
                                </div>
                            </div>
                            <div className="bg-brand-surface p-3 rounded-md">
                                <p className="text-sm text-brand-secondary font-semibold">AI Agent Analysis:</p>
                                <p className="text-sm text-brand-muted mt-1">{item.analysis}</p>
                                <p className="text-center mt-2 text-sm font-bold text-brand-success">{item.aiEfficiencyGain}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </EffectivenessInfoCard>

        <BiaSlaSummaryDashboard />
    </div>
)};

const ServiceLineAnalysisTab: React.FC<{ criticalApplication: 'e-commerce' | 'call center' | 'mobile application' }> = ({ criticalApplication }) => {
    const serviceLineAssets = threatIntelligenceData.ismsCriticalAssets.filter(asset => asset.serviceLine === criticalApplication);
    const affectedTtpIds = [...new Set(serviceLineAssets.flatMap(asset => asset.ttps))];
    const serviceLineTTPs = threatIntelligenceData.threatMaturity.filter(ttp => affectedTtpIds.includes(ttp.ttpId));
    
    const financialData = resilienceData.serviceLineFinancialsData[criticalApplication];
    const unavailabilityData = resilienceData.unavailabilityImpactData.find(d => d.name.toLowerCase() === criticalApplication);
    
    const serviceKey: 'ecommerce' | 'callCenter' | 'mobileApp' = 
        criticalApplication === 'e-commerce' ? 'ecommerce' :
        criticalApplication === 'call center' ? 'callCenter' :
        'mobileApp';
    
    const serviceData = resilienceData[serviceKey];
    const improvementCases = serviceData.improvementCases;

    const assetCaseMap = serviceLineAssets.map(asset => {
        const relatedCases = serviceData.alerts.filter(alert => 
            asset.ttps.some(assetTtp => 
                alert.ttps.some(alertTtp => alertTtp.id === assetTtp)
            )
        );
        return {
            assetName: asset.name,
            cases: relatedCases,
        };
    }).filter(item => item.cases.length > 0);

    const rtoHours = parseFloat(resilienceData.rtoSummaryData.find(s => s.service.toLowerCase() === criticalApplication)?.rto || '0');

    const parseMttrToHours = (mttr: string): number | null => {
        if (!mttr || mttr === 'N/A') return null;
        const parts = mttr.split(' ');
        if (parts.length < 2) return null;
        const value = parseFloat(parts[0]);
        if (isNaN(value)) return null;
        const unit = parts[1].toLowerCase();
        if (unit.startsWith('hour')) {
            return value;
        } else if (unit.startsWith('min')) {
            return value / 60;
        }
        return null;
    };
    
    const closedAlerts = serviceData.alerts.filter(a => a.status === 'Closed');
    
    let casesWithinRto = 0;
    let casesExceedingRto = 0;
    
    closedAlerts.forEach(alert => {
        const mttrHours = parseMttrToHours(alert.mttr);
        if (mttrHours !== null) {
            if (mttrHours <= rtoHours) {
                casesWithinRto++;
            } else {
                casesExceedingRto++;
            }
        }
    });

    const effectivenessData = [
        { name: 'Cases Within RTO', count: casesWithinRto, fill: '#3FB950' },
        { name: 'Cases Exceeding RTO', count: casesExceedingRto, fill: '#F85149' },
    ];

    return (
        <div className="space-y-6">
            <SlaMetricsDashboard 
                slaPerformanceData={serviceData.slaPerformance}
                slaTargets={serviceData.slaTargets}
                incidentSeverityData={serviceData.incidentSeverity}
            />

            <div className="mt-8 pt-8 border-t-2 border-brand-border">
                 <EffectivenessInfoCard 
                    title="Financial Impact Analysis"
                    description="This section analyzes the financial aspects of security for this service, comparing security investments against potential business losses from downtime."
                 >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                            <h4 className="text-center font-semibold text-brand-secondary mb-2">Investments vs. Potential Loss</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={financialData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                                    <XAxis dataKey="month" stroke="#8B949E" />
                                    <YAxis yAxisId="left" orientation="left" stroke="#8B949E" tickFormatter={(v) => `$${(v/1000)}k`} />
                                    <YAxis yAxisId="right" orientation="right" stroke="#8B949E" tickFormatter={(v) => `$${(v/1000000)}M`} />
                                    <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }} formatter={(value: number) => `$${value.toLocaleString()}`} />
                                    <RechartsLegend />
                                    <Bar yAxisId="left" dataKey="mdrMonthlyCost" name="MDR monthly cost" fill="#58A6FF" />
                                    <Bar yAxisId="right" dataKey="potentialLoss" name="Potential Loss" fill="#F85149" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div>
                            <h4 className="text-center font-semibold text-brand-secondary mb-2">Service Unavailability Financial Impact</h4>
                            {unavailabilityData && (
                                <table className="min-w-full text-sm mt-8">
                                    <thead className="bg-brand-bg">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Downtime</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Potential Loss</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-brand-border">
                                        <tr>
                                            <td className="px-4 py-3 font-semibold text-brand-secondary">7 hours</td>
                                            <td className="px-4 py-3 font-semibold text-brand-warning">${unavailabilityData.sevenHourLoss.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-semibold text-brand-secondary">24 hours</td>
                                            <td className="px-4 py-3 font-semibold text-brand-danger">${unavailabilityData.twentyFourHourLoss.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-bold text-brand-secondary">72 hours</td>
                                            <td className="px-4 py-3 font-bold text-brand-danger">${unavailabilityData.seventyTwoHourLoss.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                    <EffectivenessLegend items={[ { term: 'MDR', definition: 'Managed Detection and Response' } ]} />
                </EffectivenessInfoCard>
            </div>
            
            <EffectivenessInfoCard title="Effectiveness Impact Analysis (MTTR vs. RTO)">
                <p className="text-sm text-brand-muted mb-4">
                    This chart analyzes the effectiveness of incident response by comparing the Mean Time to Resolve (MTTR) for closed cases against the business-defined Recovery Time Objective (RTO) of <span className="font-bold text-brand-primary">{rtoHours} hours</span>. Cases resolved within the RTO demonstrate effective resilience, minimizing business impact.
                </p>
                <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={effectivenessData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                        <XAxis type="number" stroke="#8B949E" allowDecimals={false} />
                        <YAxis type="category" dataKey="name" stroke="#8B949E" width={150} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }}
                            cursor={{ fill: 'rgba(139, 148, 158, 0.1)' }}
                        />
                        <Bar dataKey="count" name="Number of Cases">
                            {effectivenessData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
                <EffectivenessLegend items={[ { term: 'MTTR', definition: 'Mean Time to Resolve - The average time taken to resolve an incident after it has been detected.' }, { term: 'RTO', definition: 'Recovery Time Objective - The maximum tolerable duration of any outage.' } ]} />
            </EffectivenessInfoCard>

            <EffectivenessInfoCard 
                title={`ISMS Critical Asset Inventory & Risk: ${criticalApplication.replace(/\b\w/g, l => l.toUpperCase())}`}
                description="This table lists the critical assets supporting this critical application, their risk posture, associated threats, and current detection rule coverage."
            >
                 <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg sticky top-0">
                        <tr>
                             <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Asset, Typology & Critical Application</th>
                             <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Inherent Risk (C-I-A)</th>
                             <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Residual Risk (C-I-A)</th>
                             <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Threats (Campaigns & TTPs)</th>
                             <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Detection Coverage</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {serviceLineAssets.map(asset => (
                            <tr key={asset.name}>
                                <td className="px-4 py-4 align-top text-sm font-medium text-brand-secondary">
                                    {asset.name}
                                    <div className="text-xs text-brand-muted">{asset.typology}</div>
                                    <div className="text-xs text-brand-primary capitalize">{asset.serviceLine}</div>
                                </td>
                                <td className="px-4 py-4 align-top text-sm">
                                    <span className={effectivenessRiskColorClass(asset.inherentRisk.c)}>C:{asset.inherentRisk.c}</span>, <span className={effectivenessRiskColorClass(asset.inherentRisk.i)}>I:{asset.inherentRisk.i}</span>, <span className={effectivenessRiskColorClass(asset.inherentRisk.a)}>A:{asset.inherentRisk.a}</span>
                                </td>
                                 <td className="px-4 py-4 align-top text-sm">
                                    <span className={effectivenessRiskColorClass(asset.residualRisk.c)}>C:{asset.residualRisk.c}</span>, <span className={effectivenessRiskColorClass(asset.residualRisk.i)}>I:{asset.residualRisk.i}</span>, <span className={effectivenessRiskColorClass(asset.residualRisk.a)}>A:{asset.residualRisk.a}</span>
                                </td>
                                <td className="px-4 py-4 align-top text-sm text-brand-muted max-w-xs">
                                    <div className="font-semibold text-brand-secondary">Campaigns:</div>
                                    {asset.campaigns.join(', ') || 'N/A'}
                                     <div className="font-semibold text-brand-secondary mt-1">TTPs:</div>
                                     {asset.ttps.join(', ') || 'N/A'}
                                </td>
                                 <td className="px-4 py-4 align-top text-sm text-brand-muted">
                                    <EffectivenessMaturityMeter activated={asset.detectionRules.activated} available={asset.detectionRules.available} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <EffectivenessLegend items={[ { term: 'ISMS', definition: 'Information Security Management System' }, { term: 'C', definition: 'Confidentiality' }, { term: 'I', definition: 'Integrity' }, { term: 'A', definition: 'Availability' }, { term: 'TTP', definition: 'Tactic, Technique, and Procedure' } ]} />
            </EffectivenessInfoCard>

             <EffectivenessInfoCard 
                title="New Threat Campaign & Use Case ready"
                description="This section highlights active threat campaigns relevant to this critical application's assets and the maturity of detection capabilities against associated TTPs."
            >
                <div className="space-y-2 mb-4">
                    <p><span className="font-semibold text-brand-secondary">Campaigns: </span><span className="text-brand-muted">{threatIntelligenceData.threatProfile.campaigns.slice(0, 5).join(', ')}...</span></p>
                    <p><span className="font-semibold text-brand-secondary">Actors: </span><span className="text-brand-muted">{threatIntelligenceData.threatProfile.actors.slice(0, 5).join(', ')}...</span></p>
                    <p><span className="font-semibold text-brand-secondary">Malware: </span><span className="text-brand-muted">{threatIntelligenceData.threatProfile.malware.slice(0, 5).join(', ')}...</span></p>
                </div>
                 <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                         <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">TTP (ID & Name)</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Threats</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Detection Maturity</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Affected Systems</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {serviceLineTTPs.map(ttp => (
                            <tr key={ttp.ttpId}>
                                <td className="px-4 py-4 align-top text-sm font-semibold text-brand-secondary">{ttp.ttpName} <span className="text-xs font-normal">({ttp.ttpId})</span></td>
                                <td className="px-4 py-4 align-top text-sm text-brand-muted">
                                    <div><span className="font-semibold">Actors:</span> {ttp.actors.join(', ')}</div>
                                    <div className="mt-1"><span className="font-semibold">Malware:</span> {ttp.malware.join(', ')}</div>
                                </td>
                                <td className="px-4 py-4 align-top text-sm">
                                    <EffectivenessMaturityMeter activated={ttp.activatedRules} available={ttp.availableRules} />
                                </td>
                                <td className="px-4 py-4 align-top text-sm text-brand-muted">
                                    <ul className="list-disc pl-4">
                                        {ttp.affectedSystems.filter(s => s.serviceLine === criticalApplication).map(s => <li key={s.name}>{s.name}</li>)}
                                    </ul>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <EffectivenessLegend items={[ { term: 'TTP', definition: 'Tactic, Technique, and Procedure' } ]} />
            </EffectivenessInfoCard>

            <EffectivenessInfoCard 
                title="Recent Security Alerts (Google SecOps)"
                description="This table shows the most recent security alerts generated from Google SecOps that are relevant to this critical application."
            >
                 <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Case ID</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Title</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">MTTR</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Status</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Priority</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Owner</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">TTPs</th>
                        </tr>
                    </thead>
                     <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {serviceData.alerts.map(a => (
                            <tr key={a.caseId}>
                                <td className="px-4 py-4 text-sm font-semibold text-brand-primary underline cursor-pointer">{a.caseId}</td>
                                <td className="px-4 py-4 text-sm text-brand-secondary">{a.caseTitle}</td>
                                <td className="px-4 py-4 text-sm text-brand-muted">{a.mttr}</td>
                                <td className="px-4 py-4 text-sm text-brand-muted">{a.status}</td>
                                <td className={`px-4 py-4 text-sm font-bold ${effectivenessRiskColorClass(a.priority)}`}>{a.priority}</td>
                                <td className="px-4 py-4 text-sm text-brand-muted">{a.owner}</td>
                                <td className="px-4 py-4 text-sm text-brand-muted">{a.ttps.map(t => t.id).join(', ')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <EffectivenessLegend items={[ { term: 'MTTR', definition: 'Mean Time to Resolve' }, { term: 'TTP', definition: 'Tactic, Technique, and Procedure' } ]} />
            </EffectivenessInfoCard>

            <EffectivenessInfoCard 
                title="Critical Asset Case Correlation"
                description="This table correlates recent security cases with the specific critical assets they affected within this critical application."
            >
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Critical Asset</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Associated Cases (Last 30 Days)</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {assetCaseMap.length > 0 ? assetCaseMap.map(item => (
                            <tr key={item.assetName}>
                                <td className="px-4 py-4 align-top text-sm font-semibold text-brand-secondary">{item.assetName}</td>
                                <td className="px-4 py-4 text-sm">
                                    {item.cases.length > 0 ? (
                                        <ul className="space-y-1">
                                            {item.cases.map(c => (
                                                <li key={c.caseId}>
                                                    <span className="font-semibold text-brand-primary">{c.caseId}</span>
                                                    <span className="text-brand-muted"> - Priority: </span>
                                                    <span className={`font-bold ${effectivenessRiskColorClass(c.priority)}`}>{c.priority}</span>
                                                    <span className="text-brand-muted">, Status: {c.status}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <span className="text-brand-muted">No associated cases in the last 30 days.</span>
                                    )}
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={2} className="px-4 py-4 text-sm text-center text-brand-muted">No correlated cases found for critical assets in this critical application.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
                <EffectivenessLegend items={[ { term: 'Priority', definition: 'The severity level of the security case (e.g., Critical, High).' }, { term: 'Status', definition: 'The current state of the case (e.g., Open, In Progress).' } ]} />
            </EffectivenessInfoCard>

            <EffectivenessInfoCard 
                title="Potential Improvement Cases for KPI Reduction"
                description="This table identifies potential automation and improvement projects that can reduce key performance indicators like MTTR."
            >
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Improvement Case</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Description</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Impacted KPIs</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Estimated Reduction</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {improvementCases.map(ic => (
                            <tr key={ic.id}>
                                <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{ic.title}</td>
                                <td className="px-4 py-4 text-sm text-brand-muted">{ic.description}</td>
                                <td className="px-4 py-4 text-sm text-brand-primary font-bold">{ic.impactedKpis.join(', ')}</td>
                                <td className="px-4 py-4 text-sm text-brand-success font-bold">{ic.estimatedReduction}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <EffectivenessLegend items={[ { term: 'KPI', definition: 'Key Performance Indicator' }, { term: 'MTTD', definition: 'Mean Time to Detect' }, { term: 'MTTA', definition: 'Mean Time to Acknowledge' }, { term: 'MTTN', definition: 'Mean Time to Notify' }, { term: 'MTTR', definition: 'Mean Time to Resolve' } ]} />
            </EffectivenessInfoCard>

        </div>
    );
};

const EffectivenessTab: React.FC = () => {
    const tabs = [
        { label: 'MDR Effectiveness', content: <MdrEffectivenessTab /> },
        { label: 'E-commerce Analysis', content: <ServiceLineAnalysisTab criticalApplication="e-commerce" /> },
        { label: 'Call Center Analysis', content: <ServiceLineAnalysisTab criticalApplication="call center" /> },
        { label: 'Mobile App Analysis', content: <ServiceLineAnalysisTab criticalApplication="mobile application" /> },
    ];

    return (
        <div className="animate-fade-in">
            <h1 className="text-xl font-bold text-brand-secondary mb-2">MDR Effectiveness Analysis</h1>
            <p className="text-brand-muted -mt-1 mb-6">This module provides a detailed analysis of the Managed Detection and Response (MDR) service's effectiveness, correlating security alerts and response times with business impact and financial risk.</p>
            <TabbedContent tabs={tabs} />
        </div>
    );
};
// --- END of Effectiveness Tab Components ---

const MonitoringResponse: React.FC = () => {
  const tabs = [
    { label: 'Data Analysis', content: <DataAnalysisTab /> },
    { label: 'Action Plan', content: <ActionPlanTab /> },
    { label: 'Budget Impact', content: <BudgetImpactTab /> },
    { label: 'Resources Optimization', content: <ResourcesOptimizationTab /> },
    { label: 'Effectiveness', content: <EffectivenessTab /> },
  ];

  return (
    <div>
      <Breadcrumbs path={['Home', 'Monitoring & Response (SOC)']} />
      <h1 className="text-2xl font-bold text-brand-secondary mb-2">Monitoring & Response (SOC)</h1>
      <p className="text-brand-muted -mt-1 mb-6">This module provides a comprehensive overview of the Security Operations Center's performance, from threat coverage to budget impact.</p>
      <TabbedContent tabs={tabs} />
    </div>
  );
};

export default MonitoringResponse;
