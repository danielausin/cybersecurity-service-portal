
import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TabbedContent from '../components/TabbedContent';
import TrendChart from '../components/TrendChart';
import { identityHygiene, privilegedAccess, authAccess, iamGovernance, iamActionPlan, iamBudgetTrend, IamMetric } from '../data/iamData';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; description?: string }> = ({ title, children, description }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-brand-secondary mb-2">{title}</h3>
        {description && <p className="text-sm text-brand-muted mb-4">{description}</p>}
        {children}
    </div>
);

const IamWidget: React.FC<{ metric: IamMetric; onSelect: (m: IamMetric) => void }> = ({ metric, onSelect }) => {
    const statusColors = {
        Critical: 'text-brand-danger border-brand-danger bg-red-900/10',
        Warning: 'text-brand-warning border-brand-warning bg-yellow-900/10',
        Success: 'text-brand-success border-brand-success bg-green-900/10',
    };

    return (
        <button 
            onClick={() => onSelect(metric)}
            className="p-4 rounded-lg border border-brand-border bg-brand-surface transition-all hover:border-brand-primary text-left group focus:outline-none focus:ring-2 focus:ring-brand-primary"
        >
            <div className="flex justify-between items-start mb-2">
                <h4 className="text-xs font-bold text-brand-muted uppercase tracking-wider group-hover:text-brand-primary transition-colors">{metric.name}</h4>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold uppercase ${statusColors[metric.status]}`}>
                    {metric.status}
                </span>
            </div>
            <div className="flex items-baseline space-x-2">
                <p className={`text-2xl font-bold ${metric.status === 'Critical' ? 'text-brand-danger' : metric.status === 'Warning' ? 'text-brand-warning' : 'text-brand-success'}`}>
                    {metric.value}
                </p>
            </div>
            <p className="text-[11px] text-brand-muted mt-2 leading-tight h-8 overflow-hidden">
                {metric.description}
            </p>
            <div className="mt-3 pt-3 border-t border-brand-border grid grid-cols-2 gap-2 text-[10px]">
                <div>
                    <span className="text-brand-muted block uppercase">Target</span>
                    <span className="text-brand-secondary font-semibold">{metric.target}</span>
                </div>
                <div>
                    <span className="text-brand-muted block uppercase">Risk Threshold</span>
                    <span className="text-brand-secondary font-semibold">{metric.threshold}</span>
                </div>
            </div>
            <div className="mt-3 text-right">
                <span className="text-[9px] text-brand-primary font-bold uppercase underline opacity-0 group-hover:opacity-100 transition-opacity">View Details →</span>
            </div>
        </button>
    );
};

const MetricDetailView: React.FC<{ metric: IamMetric; onBack: () => void }> = ({ metric, onBack }) => {
    const statusColors = {
        Critical: 'text-brand-danger',
        Warning: 'text-brand-warning',
        Success: 'text-brand-success',
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <button 
                onClick={onBack}
                className="text-brand-primary hover:underline text-sm flex items-center mb-4"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Dashboard
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <InfoCard title="Situation Summary">
                        <p className="text-brand-secondary leading-relaxed">{metric.situationSummary}</p>
                    </InfoCard>

                    <InfoCard title="Potential Business Impact">
                        <div className="bg-brand-bg p-4 rounded-md border-l-4 border-brand-danger">
                            <p className="text-brand-secondary">{metric.potentialImpact}</p>
                        </div>
                    </InfoCard>

                    <InfoCard title="Technical Evidence & Examples" description="Specific data points and log entries justifying the current metric status.">
                        <div className="space-y-4">
                            {metric.evidence?.map((ev, idx) => (
                                <div key={idx} className="bg-brand-bg p-3 rounded border border-brand-border font-mono text-[11px] leading-relaxed">
                                    <div className="flex justify-between border-b border-brand-border pb-1 mb-2">
                                        <span className="text-brand-primary font-bold">{ev.entity}</span>
                                        <span className="text-brand-muted uppercase text-[9px]">{ev.system}</span>
                                    </div>
                                    <div className="text-brand-secondary">{ev.details}</div>
                                </div>
                            )) || <p className="text-brand-muted italic text-sm text-center py-4">No evidence samples currently listed.</p>}
                        </div>
                    </InfoCard>

                    <InfoCard title="Recommended Remediation Actions">
                        <ul className="space-y-3">
                            {metric.remediationSteps.map((step, i) => (
                                <li key={i} className="flex items-start">
                                    <span className="flex-shrink-0 w-6 h-6 bg-brand-primary text-brand-bg rounded-full flex items-center justify-center text-xs font-bold mr-3">{i+1}</span>
                                    <span className="text-brand-muted text-sm pt-0.5">{step}</span>
                                </li>
                            ))}
                        </ul>
                    </InfoCard>
                </div>

                <div className="space-y-6">
                    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 flex flex-col items-center">
                        <span className="text-brand-muted text-xs uppercase block mb-2">Metric Value</span>
                        <span className={`text-5xl font-bold ${statusColors[metric.status]}`}>{metric.value}</span>
                        <div className="w-full pt-6 mt-6 border-t border-brand-border grid grid-cols-2 gap-4 text-center">
                            <div>
                                <span className="text-brand-muted text-[10px] uppercase block">Target</span>
                                <span className="text-brand-secondary font-bold">{metric.target}</span>
                            </div>
                            <div>
                                <span className="text-brand-muted text-[10px] uppercase block">Risk Limit</span>
                                <span className="text-brand-secondary font-bold">{metric.threshold}</span>
                            </div>
                        </div>
                        <div className={`mt-6 w-full text-center text-xs font-bold uppercase p-2 rounded ${metric.status === 'Critical' ? 'bg-red-900/20 text-brand-danger' : metric.status === 'Warning' ? 'bg-yellow-900/20 text-brand-warning' : 'bg-green-900/20 text-brand-success'}`}>
                            Status: {metric.status}
                        </div>
                    </div>

                    <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
                        <h4 className="text-sm font-semibold text-brand-secondary mb-3">Metric Definition</h4>
                        <p className="text-xs text-brand-muted leading-tight">{metric.description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const DashboardTab: React.FC<{ onSelect: (m: IamMetric) => void }> = ({ onSelect }) => (
    <div className="space-y-8 animate-fade-in">
        <section>
            <h2 className="text-xl font-bold text-brand-secondary mb-4 flex items-center">
                <span className="w-1.5 h-6 bg-brand-primary rounded-full mr-3"></span>
                Identity Hygiene
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {identityHygiene.map(m => <IamWidget key={m.id} metric={m} onSelect={onSelect} />)}
            </div>
        </section>

        <section>
            <h2 className="text-xl font-bold text-brand-secondary mb-4 flex items-center">
                <span className="w-1.5 h-6 bg-brand-warning rounded-full mr-3"></span>
                Privileged Access (PAM)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {privilegedAccess.map(m => <IamWidget key={m.id} metric={m} onSelect={onSelect} />)}
            </div>
        </section>

        <section>
            <h2 className="text-xl font-bold text-brand-secondary mb-4 flex items-center">
                <span className="w-1.5 h-6 bg-brand-success rounded-full mr-3"></span>
                Authentication & Access
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {authAccess.map(m => <IamWidget key={m.id} metric={m} onSelect={onSelect} />)}
            </div>
        </section>

        <section>
            <h2 className="text-xl font-bold text-brand-secondary mb-4 flex items-center">
                <span className="w-1.5 h-6 bg-brand-danger rounded-full mr-3"></span>
                Governance & Lifecycle
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {iamGovernance.map(m => <IamWidget key={m.id} metric={m} onSelect={onSelect} />)}
            </div>
        </section>
    </div>
);

const ActionPlanTab: React.FC = () => (
    <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-brand-surface border border-brand-border rounded-lg p-4 text-center">
                <h4 className="text-brand-muted text-xs font-bold uppercase tracking-widest">Total Projects</h4>
                <p className="text-3xl font-bold text-brand-primary mt-1">{iamActionPlan.length}</p>
            </div>
            <div className="bg-brand-surface border border-brand-border rounded-lg p-4 text-center">
                <h4 className="text-brand-muted text-xs font-bold uppercase tracking-widest">Critical Tasks</h4>
                <p className="text-3xl font-bold text-brand-danger mt-1">{iamActionPlan.filter(p => p.priority === 'Critical').length}</p>
            </div>
            <div className="bg-brand-surface border border-brand-border rounded-lg p-4 text-center">
                <h4 className="text-brand-muted text-xs font-bold uppercase tracking-widest">Est. Portfolio Cost</h4>
                <p className="text-3xl font-bold text-brand-secondary mt-1">${iamActionPlan.reduce((s,p) => s+p.cost, 0).toLocaleString()}</p>
            </div>
            <div className="bg-brand-surface border border-brand-border rounded-lg p-4 text-center">
                <h4 className="text-brand-muted text-xs font-bold uppercase tracking-widest">Est. Total Effort</h4>
                <p className="text-3xl font-bold text-brand-warning mt-1">~2.7k hrs</p>
            </div>
        </div>

        <InfoCard title="Strategic Prioritization Roadmap" description="Prioritized roadmap based on Dashboard risk telemetry.">
            <div className="bg-brand-bg p-4 rounded border border-brand-border mb-6">
                <p className="text-sm text-brand-muted italic">
                    "Our prioritization logic ranks <strong className="text-brand-danger">Standing Privileges (28%)</strong> and <strong className="text-brand-danger">Legacy Auth Sign-ins (142)</strong> as the top critical items for Q2 remediation. Projects IAM-PRJ-01 through 04 are non-negotiable for achieving high-risk threshold alignment."
                </p>
            </div>
            
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase">Priority</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase">ID / Project Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase">Strategic Justification</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase">Target</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-brand-muted uppercase">Est. Cost</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border bg-brand-surface">
                        {iamActionPlan.map(p => (
                            <tr key={p.id} className="hover:bg-brand-bg/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                        p.priority === 'Critical' ? 'bg-red-900/20 text-brand-danger border border-brand-danger' :
                                        p.priority === 'High' ? 'bg-yellow-900/20 text-brand-warning border border-brand-warning' :
                                        'bg-blue-900/20 text-brand-primary border border-brand-primary'
                                    }`}>
                                        {p.priority}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-xs text-brand-primary font-mono mb-0.5">{p.id}</div>
                                    <div className="text-sm font-semibold text-brand-secondary">{p.project}</div>
                                    <div className="text-[10px] text-brand-muted flex gap-2 mt-1">
                                        <span>Effort: {p.effort}</span>
                                        <span>Deadline: {p.deadline}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-xs text-brand-muted max-w-md leading-relaxed">
                                    {p.justification}
                                </td>
                                <td className="px-6 py-4 text-xs font-medium text-brand-secondary">{p.target}</td>
                                <td className="px-6 py-4 text-sm font-bold text-brand-primary">${p.cost.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </InfoCard>
    </div>
);

const BudgetImpactTab: React.FC = () => (
    <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                <h4 className="text-brand-muted text-sm font-semibold uppercase">Total Annual IAM Budget</h4>
                <p className="text-4xl font-bold text-brand-primary mt-2">$210,000</p>
            </div>
            <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                <h4 className="text-brand-muted text-sm font-semibold uppercase">YTD Projects Spend</h4>
                <p className="text-4xl font-bold text-brand-warning mt-2">$87,000</p>
            </div>
            <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                <h4 className="text-brand-muted text-sm font-semibold uppercase">Licensing/Maintenance</h4>
                <p className="text-4xl font-bold text-brand-success mt-2">$95,500</p>
            </div>
        </div>
        
        <InfoCard title="IAM Spending Trend">
            <TrendChart 
                data={iamBudgetTrend} 
                title="" 
                lines={[
                    { dataKey: 'maintenance', name: 'Maintenance & Licenses', stroke: '#3FB950' },
                    { dataKey: 'projects', name: 'Strategic Projects', stroke: '#D29922' }
                ]} 
            />
        </InfoCard>
    </div>
);

const Iam: React.FC = () => {
    const [selectedMetric, setSelectedMetric] = useState<IamMetric | null>(null);

    const tabs = [
        { label: 'Dashboard', content: <DashboardTab onSelect={setSelectedMetric} /> },
        { label: 'Action Plan', content: <ActionPlanTab /> },
        { label: 'Budget Impact', content: <BudgetImpactTab /> },
    ];

    const breadcrumbPath = ['CyberSecurity Service Portal', 'IAM'];
    if (selectedMetric) {
        breadcrumbPath.push(selectedMetric.name);
    }

    return (
        <div className="space-y-6">
            <Breadcrumbs path={breadcrumbPath} />
            
            {selectedMetric ? (
                <div className="animate-fade-in">
                    <h1 className="text-2xl font-bold text-brand-secondary mb-2">{selectedMetric.name}</h1>
                    <p className="text-brand-muted -mt-1 mb-6">Deep dive into identity risk and remediation strategy.</p>
                    <MetricDetailView metric={selectedMetric} onBack={() => setSelectedMetric(null)} />
                </div>
            ) : (
                <>
                    <h1 className="text-2xl font-bold text-brand-secondary mb-2">Identity & Access Management (IAM)</h1>
                    <p className="text-brand-muted -mt-1 mb-6">Centralized monitoring of identity lifecycle, privileged access, and authentication security.</p>
                    <TabbedContent tabs={tabs} />
                </>
            )}
        </div>
    );
};

export default Iam;
