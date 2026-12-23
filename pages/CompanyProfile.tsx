
import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TabbedContent from '../components/TabbedContent';
import { companyProfileData } from '../data/companyProfileData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend as RechartsLegend, ResponsiveContainer, Cell } from 'recharts';
import { OptimizedBudgetAllocation, OptimizedProject } from '../types';

const { 
    companyProfileInfo, 
    cmdbSources, 
    budget, 
    strategicProjects, 
    projectCostSummary, 
    currentBudgetAllocation, 
    optimizedBudgetAllocation, 
    optimizationActions,
    optimizedProjects
} = companyProfileData;


const InfoCard: React.FC<{ title: string; children: React.ReactNode; className?: string, description?: string }> = ({ title, children, className, description }) => (
    <div className={`bg-brand-surface border border-brand-border rounded-lg p-6 ${className}`}>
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

const DataAnalysisTab: React.FC = () => (
    <div className="space-y-6">
        <InfoCard title="Company Threat Profile" description="This section provides a high-level overview of the company's operational context, including its industry, assets, and regulatory obligations.">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                <div>
                    <p className="text-brand-muted">Company Type</p>
                    <p className="font-semibold text-brand-secondary">{companyProfileInfo.type}</p>
                </div>
                <div>
                    <p className="text-brand-muted">Primary Location</p>
                    <p className="font-semibold text-brand-secondary">{companyProfileInfo.location}</p>
                </div>
                <div>
                    <p className="text-brand-muted">Cloud Assets</p>
                    <p className="font-semibold text-brand-secondary">{companyProfileInfo.cloudAssets.join(', ')}</p>
                </div>
                <div>
                    <p className="text-brand-muted">Compliance Framework</p>
                    <p className="font-semibold text-brand-secondary">{companyProfileInfo.complianceFramework}</p>
                </div>
                <div>
                    <p className="text-brand-muted">Countries of Operation</p>
                    <p className="font-semibold text-brand-secondary">{companyProfileInfo.countries.join(', ')}</p>
                </div>
                 <div>
                    <p className="text-brand-muted">Number of Employees</p>
                    <p className="font-semibold text-brand-secondary">{companyProfileInfo.employees.toLocaleString()}</p>
                </div>
                 <div className="lg:col-span-3">
                     <p className="text-brand-muted">Business Services & Revenue Plan</p>
                     <div className="flex space-x-4">
                        {companyProfileInfo.serviceRevenue.map(s => (
                            <p key={s.service} className="font-semibold text-brand-secondary">{s.service}: <span className="text-brand-primary">{s.revenue}</span></p>
                        ))}
                     </div>
                </div>
            </div>
            <Legend items={[{term: 'GCP', definition: 'Google Cloud Platform'}, {term: 'ISO', definition: 'International Organization for Standardization'}]} />
        </InfoCard>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <InfoCard title="Information Security CMDB" description="This table lists the key information and technology assets that serve as log sources for security monitoring.">
                <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full">
                        <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Log Source</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-border">
                            {cmdbSources.map(source => (
                                <tr key={source.id}>
                                    <td className="px-4 py-2 text-sm font-medium text-brand-secondary">{source.logSource}</td>
                                    <td className="px-4 py-2 text-sm text-brand-muted">{source.details}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <Legend items={[{term: 'EDR', definition: 'Endpoint Detection & Response'}, {term: 'AWS', definition: 'Amazon Web Services'}, {term: 'CRM', definition: 'Customer Relationship Management'}, {term: 'ERP', definition: 'Enterprise Resource Planning'}, {term: 'MDM', definition: 'Mobile Device Management'}, {term: 'VM', definition: 'Virtual Machine'}, {term: 'CASB', definition: 'Cloud Access Security Broker'}, {term: 'DLP', definition: 'Data Loss Prevention'}]} />
            </InfoCard>
            <InfoCard title="Annual & Monthly Budget" description="This table provides a breakdown of the annual and monthly security budget across various services and technologies.">
                 <div className="overflow-x-auto max-h-96">
                    <table className="min-w-full">
                        <thead className="bg-brand-bg sticky top-0">
                            <tr>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Service / Technology</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Cost</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-border">
                            {budget.map(item => (
                                <tr key={item.service}>
                                    <td className="px-4 py-2 text-sm font-medium text-brand-secondary">{item.service}</td>
                                    <td className="px-4 py-2 text-sm text-brand-muted">{item.cost}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <Legend items={[{term: 'SOC', definition: 'Security Operations Center'}, {term: 'ISMS', definition: 'Information Security Management System'}, {term: 'CMDB', definition: 'Configuration Management Database'}]} />
            </InfoCard>
        </div>
    </div>
);

const ActionPlanTab: React.FC = () => (
    <div className="space-y-6">
        {strategicProjects.map(category => (
            <InfoCard key={category.title} title={`${category.title} (Priority: ${category.priority})`} description={`This table outlines strategic security projects for ${category.title}, detailing their objectives, costs, and timelines.`}>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                         <thead className="bg-brand-bg">
                            <tr>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase w-8">ID</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase w-1/5">Project</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase w-2/5">Objective</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Est. Cost</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Start</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">End</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Type</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-border">
                           {category.projects.map(p => (
                               <tr key={p.id}>
                                   <td className="px-4 py-2 text-sm font-bold text-brand-primary">{p.id}</td>
                                   <td className="px-4 py-2 text-sm font-medium text-brand-secondary">{p.project}</td>
                                   <td className="px-4 py-2 text-sm text-brand-muted">{p.objective}</td>
                                   <td className="px-4 py-2 text-sm text-brand-muted">${p.cost.toLocaleString()}</td>
                                   <td className="px-4 py-2 text-sm text-brand-muted">{p.start}</td>
                                   <td className="px-4 py-2 text-sm text-brand-muted">{p.end}</td>
                                   <td className="px-4 py-2 text-sm text-brand-muted">{p.type}</td>
                               </tr>
                           ))}
                        </tbody>
                    </table>
                </div>
                 <Legend items={[
                    { term: 'WAF', definition: 'Web Application Firewall' },
                    { term: 'SQLi', definition: 'SQL Injection' },
                    { term: 'IDOR', definition: 'Insecure Direct Object Reference' },
                    { term: 'API', definition: 'Application Programming Interface' },
                    { term: 'SAST/DAST', definition: 'Static/Dynamic Application Security Testing' },
                    { term: 'CI/CD', definition: 'Continuous Integration/Continuous Deployment' },
                    { term: 'MFA', definition: 'Multi-Factor Authentication' },
                    { term: 'RASP', definition: 'Runtime Application Self-Protection' },
                    { term: 'DLP', definition: 'Data Loss Prevention' },
                    { term: 'PII/PCI', definition: 'Personally Identifiable Information/Payment Card Industry' },
                    { term: 'GRC', definition: 'Governance, Risk, and Compliance' },
                    { term: 'ISMS', definition: 'Information Security Management System' },
                    { term: 'TPRM', definition: 'Third-Party Risk Management' },
                    { term: 'BCP/DR', definition: 'Business Continuity/Disaster Recovery' },
                    { term: 'SIEM/SOAR', definition: 'Security Information and Event Management/Security Orchestration, Automation, and Response' },
                    { term: 'PAM', definition: 'Privileged Access Management' },
                ]} />
            </InfoCard>
        ))}
         <InfoCard title="Cost and Resource Breakdown" description="This table summarizes the total estimated annual costs for each category of strategic security projects.">
             <div className="overflow-x-auto">
                <table className="min-w-full">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase w-1/4">Category</th>
                             <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase w-1/4">Total Estimated Annual Cost</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase w-1/2">Justification</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border">
                        {projectCostSummary.map(s => (
                            <tr key={s.category}>
                                <td className="px-4 py-2 text-sm font-medium text-brand-secondary">{s.category}</td>
                                <td className="px-4 py-2 text-sm font-bold text-brand-primary">${s.cost.toLocaleString()}</td>
                                <td className="px-4 py-2 text-sm text-brand-muted">{s.justification}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr className="bg-brand-bg border-t-2 border-brand-border">
                            <td className="px-4 py-3 text-sm font-bold text-brand-secondary text-right">Grand Total</td>
                            <td className="px-4 py-3 text-lg font-bold text-brand-primary">${projectCostSummary.reduce((acc, s) => acc + s.cost, 0).toLocaleString()}</td>
                            <td className="px-4 py-3 text-sm font-bold text-brand-secondary">Portfolio of {strategicProjects.flatMap(c => c.projects).length} Strategic Projects</td>
                        </tr>
                    </tfoot>
                </table>
             </div>
        </InfoCard>
    </div>
);

const BudgetImpactTab: React.FC = () => {
    const [isBudgetOptimized, setIsBudgetOptimized] = useState(false);
    const [isRoiOptimized, setIsRoiOptimized] = useState(false);
    const [isPortfolioOptimized, setIsPortfolioOptimized] = useState(false);

    const budgetData = isBudgetOptimized ? optimizedBudgetAllocation : currentBudgetAllocation;

    const renderCustomizedLabel = (props: any) => {
        const { x, y, width, value } = props;
        return (
            <text x={x + width / 2} y={y - 5} fill="#8B949E" textAnchor="middle" dominantBaseline="middle" fontSize={12}>
                {`$${(value / 1000).toFixed(0)}K`}
            </text>
        );
    };
    
    return (
        <div className="space-y-6">
            <InfoCard title="AI-Powered Budget Allocation" description="This AI agent analyzes the current budget distribution to identify opportunities for reallocating funds to high-impact areas, maximizing security effectiveness.">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4">
                        <h4 className="text-md font-semibold text-brand-secondary">Budget Optimization Agent</h4>
                        <button
                            onClick={() => setIsBudgetOptimized(!isBudgetOptimized)}
                            className="w-full bg-brand-primary text-brand-bg font-bold py-2 px-4 rounded-lg hover:bg-blue-400 transition-colors"
                        >
                            {isBudgetOptimized ? 'Revert to Current Budget' : 'Optimize Budget with AI'}
                        </button>
                    </div>
                     <div className="lg:col-span-2">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={budgetData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                                <XAxis dataKey="name" stroke="#8B949E" />
                                <YAxis stroke="#8B949E" tickFormatter={(tick) => `$${tick/1000}K`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }}
                                    formatter={(value: number) => `$${value.toLocaleString()}`}
                                />
                                <RechartsLegend wrapperStyle={{color: '#C9D1D9'}}/>
                                <Bar dataKey="current" name="Current Budget" fill="#8B949E" label={renderCustomizedLabel} />
                                {isBudgetOptimized && (
                                    <Bar dataKey="optimized" name="AI Optimized Budget" fill="#58A6FF" label={renderCustomizedLabel}>
                                        {budgetData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.change > 0 ? '#3FB950' : '#F85149'} />
                                        ))}
                                    </Bar>
                                )}
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                 <Legend items={[{term: 'ISMS', definition: 'Information Security Management System'}, {term: 'VM', definition: 'Vulnerability Management'}, {term: 'SOC', definition: 'Security Operations Center'}]} />
            </InfoCard>

            <InfoCard title="AI-Driven ROI Optimization" description="This AI agent analyzes the strategic project portfolio to generate an action plan that improves the Return on Investment (ROI) of the security program.">
                 <div className="space-y-4">
                     <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div className="flex-grow">
                             <h4 className="text-md font-semibold text-brand-secondary">Economic & Capability Optimization Agent</h4>
                        </div>
                        <button
                            onClick={() => setIsRoiOptimized(!isRoiOptimized)}
                            className="bg-brand-primary text-brand-bg font-bold py-2 px-4 rounded-lg hover:bg-blue-400 transition-colors flex-shrink-0"
                        >
                             {isRoiOptimized ? 'Hide AI Action Plan' : 'Generate AI Optimization Plan'}
                        </button>
                     </div>

                     {isRoiOptimized && (
                         <div className="bg-brand-bg p-4 rounded-lg mt-4 space-y-4 animate-fade-in">
                             {optimizationActions.map((action, index) => (
                                 <div key={index} className="border-l-4 border-brand-primary pl-4 py-2">
                                     <h5 className="font-bold text-brand-secondary">{action.title}</h5>
                                     <p className="text-sm text-brand-muted mt-1"><span className="font-semibold text-brand-primary">Recommendation:</span> {action.recommendation}</p>
                                     <p className="text-sm text-brand-success mt-1 font-medium"><span className="font-semibold">Expected Outcome:</span> {action.outcome}</p>
                                 </div>
                             ))}
                         </div>
                     )}
                 </div>
                 <Legend items={[{term: 'ROI', definition: 'Return on Investment'}, {term: 'TTP', definition: 'Tactic, Technique, and Procedure'}, {term: 'FTE', definition: 'Full-Time Equivalent'}]} />
            </InfoCard>

            <InfoCard title="AI-Driven Project Portfolio Optimization" description="This AI agent evaluates each strategic project and provides recommendations for optimization, such as cost reduction, scope adjustment, or reallocation of funds.">
                <div className="space-y-4">
                     <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div className="flex-grow">
                             <h4 className="text-md font-semibold text-brand-secondary">Project Efficiency Agent</h4>
                        </div>
                        <button
                            onClick={() => setIsPortfolioOptimized(!isPortfolioOptimized)}
                            className="bg-brand-primary text-brand-bg font-bold py-2 px-4 rounded-lg hover:bg-blue-400 transition-colors flex-shrink-0"
                        >
                             {isPortfolioOptimized ? 'Revert to Original Costs' : 'Run Portfolio Optimization'}
                        </button>
                     </div>

                    {isPortfolioOptimized && (
                        <div className="overflow-x-auto mt-6 animate-fade-in">
                             <table className="min-w-full">
                                <thead className="bg-brand-bg">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Project</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Original Cost</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Optimized Cost</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">Change</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-brand-muted uppercase">AI Justification</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-brand-border">
                                    {optimizedProjects.map(p => (
                                        <tr key={p.id}>
                                            <td className="px-4 py-3 text-sm font-medium text-brand-secondary">{p.project} <span className="text-xs text-brand-muted">({p.id})</span></td>
                                            <td className="px-4 py-3 text-sm text-brand-muted">${p.originalCost.toLocaleString()}</td>
                                            <td className="px-4 py-3 text-sm font-bold text-brand-primary">${p.optimizedCost.toLocaleString()}</td>
                                            <td className={`px-4 py-3 text-sm font-bold ${p.change > 0 ? 'text-brand-danger' : 'text-brand-success'}`}>
                                                {p.change > 0 ? `+$${p.change.toLocaleString()}` : `-$${Math.abs(p.change).toLocaleString()}`}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-brand-muted max-w-sm">{p.justification}</td>
                                        </tr>
                                    ))}
                                </tbody>
                             </table>
                        </div>
                    )}
                </div>
                 <Legend items={[{term: 'WAF', definition: 'Web Application Firewall'}, {term: 'TPRM', definition: 'Third-Party Risk Management'}, {term: 'RASP', definition: 'Runtime Application Self-Protection'}]} />
            </InfoCard>
        </div>
    );
};

const CompanyProfile: React.FC = () => {
    const tabs = [
        { label: 'Data Analysis', content: <DataAnalysisTab /> },
        { label: 'Action Plan', content: <ActionPlanTab /> },
        { label: 'Budget Impact', content: <BudgetImpactTab /> },
    ];
    
    return (
        <div className="space-y-6">
            <Breadcrumbs path={['Home', 'Company Profile']} />
            <h1 className="text-2xl font-bold text-brand-secondary mb-2">Company Profile</h1>
            <p className="text-brand-muted -mt-1 mb-6">This module provides a comprehensive overview of the organization's profile, information security assets, and strategic security budget.</p>
            <TabbedContent tabs={tabs} />
        </div>
    );
};

export default CompanyProfile;
