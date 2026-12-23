import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import TrendChart from '../components/TrendChart';
import { criticalAssetCoverageData } from '../data/criticalAssetCoverageData';
import { companyProfileData } from '../data/companyProfileData';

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

const InfoCard: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
    <div className={`bg-brand-surface border border-brand-border rounded-lg p-6 ${className}`}>
        <h3 className="text-lg font-semibold text-brand-secondary mb-4">{title}</h3>
        {children}
    </div>
);

const UpwardTrendIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-success" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L7.586 10 9 8.586l3.707-3.707z" clipRule="evenodd" />
    </svg>
);

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const colorClasses: { [key: string]: string } = {
        'Completed': 'bg-green-100 text-green-800',
        'On Track': 'bg-blue-100 text-blue-800',
        'At Risk': 'bg-yellow-100 text-yellow-800',
    };
    return (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${colorClasses[status] || 'bg-gray-100 text-gray-800'}`}>
            {status}
        </span>
    );
};

const DeviationIndicator: React.FC<{ deviation: string }> = ({ deviation }) => {
    const isNegative = deviation.startsWith('-');
    const isPositive = deviation.startsWith('+');
    const isZero = deviation.toLowerCase() === 'on budget' || deviation.toLowerCase() === 'none';

    let color = 'text-brand-muted';
    if (isPositive) color = 'text-brand-danger';
    if (isNegative) color = 'text-brand-success';
    if (isZero) color = 'text-brand-success';
    
    return <span className={`font-semibold ${color}`}>{deviation}</span>;
};

const ProjectOverviewCard: React.FC<{ projectKey: keyof typeof criticalAssetCoverageData['keyProjects'] }> = ({ projectKey }) => {
    const project = criticalAssetCoverageData.keyProjects[projectKey];
    if (!project) return null;

    return (
        <div className="bg-brand-bg border border-brand-border rounded-lg p-4 flex flex-col h-full">
            <h5 className="font-bold text-brand-primary mb-2">{project.title}</h5>
            <p className="text-xs text-brand-muted mb-3 flex-grow">{project.description}</p>
            <div className="text-xs space-y-2">
                <div>
                    <h6 className="font-semibold text-brand-secondary">Deliverables:</h6>
                    <ul className="list-disc list-inside pl-2 text-brand-muted">
                        {project.deliverables.map(d => <li key={d}>{d}</li>)}
                    </ul>
                </div>
                <div className="grid grid-cols-2 gap-x-4 pt-2 border-t border-brand-border">
                    <p><span className="font-semibold text-brand-secondary">Timeline:</span> {project.timeline}</p>
                    <p><span className="font-semibold text-brand-secondary">Est. Hours:</span> {project.hours}</p>
                    <p><span className="font-semibold text-brand-secondary">Cost:</span> ${project.cost.toLocaleString()}</p>
                    <p><span className="font-semibold text-brand-secondary">Type:</span> {project.type}</p>
                </div>
            </div>
        </div>
    );
};

interface CriticalAssetControlCoverageProps {
  setActivePage: (page: string) => void;
}

const CriticalAssetControlCoverage: React.FC<CriticalAssetControlCoverageProps> = ({ setActivePage }) => {
    const projectionLines = [
        { dataKey: 'score', name: 'Projected Coverage', stroke: '#58A6FF' },
        { dataKey: 'target', name: 'Target Coverage', stroke: '#3FB950', strokeDasharray: '5 5' }
    ];
    
    return (
        <div className="space-y-6">
            <Breadcrumbs 
                path={['Home', 'Dashboards', 'Critical Asset Control Coverage']}
                setActivePage={setActivePage}
                pageIdMap={{
                  'Home': 'company-profile',
                  'Dashboards': 'dashboard-strategic-ciso'
                }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary mb-1">Critical Asset Control Coverage</h1>
            <p className="text-brand-muted -mt-5 mb-6">% of critical assets meeting the security baseline.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <InfoCard title="Current KPI Value" className="lg:col-span-1">
                     <div className="text-center">
                        <p className="text-6xl font-bold text-brand-success">{criticalAssetCoverageData.overallScore}%</p>
                        <p className="text-brand-muted">Coverage Achieved</p>
                        <div className="mt-4 flex items-center justify-center space-x-2">
                             <p className="font-semibold text-brand-secondary">Target: {criticalAssetCoverageData.targetScore}%</p>
                             <UpwardTrendIcon />
                             <p className="text-sm text-brand-muted">Trending Up</p>
                        </div>
                    </div>
                </InfoCard>
                <div className="lg:col-span-2">
                    <TrendChart
                        data={criticalAssetCoverageData.projectionData}
                        title="Control Coverage Projection"
                        lines={projectionLines}
                    />
                </div>
            </div>

            <InfoCard title="Key Project Overviews">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {Object.keys(criticalAssetCoverageData.keyProjects).map(key => (
                         <ProjectOverviewCard key={key} projectKey={key as keyof typeof criticalAssetCoverageData['keyProjects']} />
                    ))}
                </div>
            </InfoCard>

            <InfoCard title="Project Status Monitoring">
                 <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Project (ID)</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Status</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Calendar Deviation</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Budget Deviation</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Risk Detected</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-brand-muted uppercase">Mitigation Plan</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {criticalAssetCoverageData.projectStatusData.statuses.map(s => (
                            <tr key={s.projectId}>
                                <td className="px-4 py-4 text-sm font-semibold text-brand-secondary">{companyProfileData.strategicProjects.flatMap(c => c.projects).find(p => p.id === s.projectId)?.project} ({s.projectId})</td>
                                <td className="px-4 py-4 text-sm"><StatusBadge status={s.status} /></td>
                                <td className="px-4 py-4 text-sm"><DeviationIndicator deviation={s.calendarDeviation} /></td>
                                <td className="px-4 py-4 text-sm"><DeviationIndicator deviation={s.budgetDeviation} /></td>
                                <td className="px-4 py-4 text-sm text-brand-muted max-w-xs">{s.riskDetected}</td>
                                <td className="px-4 py-4 text-sm text-brand-muted max-w-xs">{s.mitigationPlan}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </InfoCard>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <InfoCard title="Summary - Monitoring Data">
                     <table className="min-w-full">
                        <tbody>
                             {criticalAssetCoverageData.projectStatusData.summary.monitoring.map(item => (
                                <tr key={item.metric} className="border-b border-brand-border">
                                    <td className="py-3 pr-4 text-sm font-semibold text-brand-secondary">{item.metric}</td>
                                    <td className="py-3 text-sm text-brand-primary font-bold">{item.value} <span className="text-xs text-brand-muted font-normal">({item.notes})</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </InfoCard>
                <InfoCard title="Summary - Decision-Making Data">
                     <table className="min-w-full">
                         <thead className="border-b-2 border-brand-border">
                             <tr>
                                <th className="pb-2 text-left text-sm font-semibold text-brand-secondary">Area</th>
                                <th className="pb-2 text-left text-sm font-semibold text-brand-secondary">Recommendation & Impact</th>
                            </tr>
                         </thead>
                        <tbody>
                             {criticalAssetCoverageData.projectStatusData.summary.decisionMaking.map(item => (
                                <tr key={item.area} className="border-b border-brand-border">
                                    <td className="py-3 pr-4 text-sm font-semibold align-top text-brand-secondary">{item.area}</td>
                                    <td className="py-3 text-sm text-brand-muted">
                                        <p><span className="font-semibold text-brand-secondary">Recommendation: </span>{item.recommendation}</p>
                                        <p className="mt-1"><span className="font-semibold text-brand-success">Impact: </span>{item.impact}</p>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </InfoCard>
            </div>
             <Legend items={[
                { term: 'PAM', definition: 'Privileged Access Management' },
                { term: 'MFA', definition: 'Multi-Factor Authentication' },
                { term: 'DLP', definition: 'Data Loss Prevention' },
                { term: 'CASB', definition: 'Cloud Access Security Broker' },
             ]} />
        </div>
    );
};

export default CriticalAssetControlCoverage;
