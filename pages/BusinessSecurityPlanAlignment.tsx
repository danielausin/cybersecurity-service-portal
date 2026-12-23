import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { businessSecurityPlanData } from '../data/businessSecurityPlanData';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend as RechartsLegend, ResponsiveContainer, ComposedChart, ReferenceLine } from 'recharts';
import { companyProfileData } from '../data/companyProfileData';

const { alignmentData, projectStatusData } = businessSecurityPlanData;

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

const ProjectOverviewCard: React.FC<{ projectKey: keyof typeof projectStatusData['keyProjects'] }> = ({ projectKey }) => {
    const project = projectStatusData.keyProjects[projectKey];
    if (!project) return null;

    return (
        <div className="bg-brand-bg border border-brand-border rounded-lg p-4 flex flex-col">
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

const UpwardTrendIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-success" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L7.586 10 9 8.586l3.707-3.707z" clipRule="evenodd" />
    </svg>
);

interface BusinessSecurityPlanAlignmentProps {
  setActivePage: (page: string) => void;
}

const BusinessSecurityPlanAlignment: React.FC<BusinessSecurityPlanAlignmentProps> = ({ setActivePage }) => {
    
    const allAlignedProjects = alignmentData.objectives.flatMap(obj => obj.projects);
    const totalAlignedProjectCount = allAlignedProjects.length;
    const targetCompletion = 95;

    const monthMap: { [key: string]: number } = { 'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5, 'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11 };
    
    const parseDate = (dateStr: string) => {
        const [month, year] = dateStr.split('-');
        return new Date(parseInt(`20${year}`), monthMap[month] + 1, 0); // end of month
    };

    const today = new Date(); // In a real scenario, this could be a fixed date for demo purposes, e.g., new Date(2026, 5, 15) for June
    const completedProjectsCount = allAlignedProjects.filter(p => p && parseDate(p.end) < today).length;
    const currentCompletionPercentage = totalAlignedProjectCount > 0 ? Math.round((completedProjectsCount / totalAlignedProjectCount) * 100) : 0;

    const lastProjectDate = allAlignedProjects.reduce((latest, p) => {
        if (!p) return latest;
        const pDate = parseDate(p.end);
        return pDate > latest ? pDate : latest;
    }, new Date(0));

    const projectionData = [];
    if (lastProjectDate > today) {
        let currentDate = new Date(today.getFullYear(), today.getMonth(), 1);
        while (currentDate <= lastProjectDate) {
            const monthStr = `${Object.keys(monthMap).find(key => monthMap[key] === currentDate.getMonth())}-${currentDate.getFullYear().toString().slice(2)}`;
            const completedCount = allAlignedProjects.filter(p => p && parseDate(p.end) <= currentDate).length;
            const completion = totalAlignedProjectCount > 0 ? Math.round((completedCount / totalAlignedProjectCount) * 100) : 0;
            projectionData.push({ name: monthStr, Projection: completion, Target: targetCompletion });
            currentDate.setMonth(currentDate.getMonth() + 1);
        }
    }

    return (
        <div className="space-y-6">
            <Breadcrumbs 
                path={['Home', 'Dashboards', 'Business & Security Plan Alignment']}
                setActivePage={setActivePage}
                pageIdMap={{
                  'Home': 'company-profile',
                  'Dashboards': 'dashboard-strategic-ciso'
                }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary mb-2">% of security projects linked to corporate objectives</h1>
            <p className="text-brand-muted -mt-1 mb-6">This KPI measures how well the security project portfolio supports major corporate goals and tracks the completion rate of aligned projects.</p>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <InfoCard title="Current Value of KPI" description="The current percentage of aligned strategic security projects that have been completed.">
                    <div className="text-center">
                        <p className="text-6xl font-bold text-brand-success">{currentCompletionPercentage}%</p>
                        <p className="text-brand-muted">of Aligned Projects Completed</p>
                        <div className="mt-4 flex items-center justify-center space-x-2">
                             <p className="font-semibold text-brand-secondary">Target: {targetCompletion}%</p>
                             <UpwardTrendIcon />
                             <p className="text-sm text-brand-muted">Trending Up</p>
                        </div>
                    </div>
                </InfoCard>
                 <InfoCard title="KPI Achievement Projection" description="This chart projects the completion percentage of aligned projects over time against the target completion rate.">
                     <ResponsiveContainer width="100%" height={250}>
                        <ComposedChart data={projectionData}>
                             <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                             <XAxis dataKey="name" stroke="#8B949E" />
                             <YAxis stroke="#8B949E" domain={[0, 100]} tickFormatter={(tick) => `${tick}%`} />
                             <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#30363D' }} />
                             <RechartsLegend wrapperStyle={{color: '#C9D1D9'}}/>
                             <Line type="monotone" dataKey="Projection" stroke="#58A6FF" strokeWidth={2} dot={false} />
                             <Line type="monotone" dataKey="Target" stroke="#3FB950" strokeDasharray="5 5" strokeWidth={2} dot={false} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </InfoCard>
            </div>

            <InfoCard title="Key Project Overviews" description="This section provides a detailed overview of the key strategic projects driving this KPI, including their scope, deliverables, and status.">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {Object.keys(projectStatusData.keyProjects).map(key => (
                         <ProjectOverviewCard key={key} projectKey={key as keyof typeof projectStatusData['keyProjects']} />
                    ))}
                </div>
            </InfoCard>

            <InfoCard title="Project Status Monitoring" description="This table tracks the real-time status of key projects, highlighting any deviations in schedule or budget and outlining mitigation plans.">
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
                        {projectStatusData.statuses.map(s => (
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
                <InfoCard title="Summary - Monitoring Data" description="An aggregated summary of project health, highlighting overall status and budget deviations.">
                     <table className="min-w-full">
                        <tbody>
                             {projectStatusData.summary.monitoring.map(item => (
                                <tr key={item.metric} className="border-b border-brand-border">
                                    <td className="py-3 pr-4 text-sm font-semibold text-brand-secondary">{item.metric}</td>
                                    <td className="py-3 text-sm text-brand-primary font-bold">{item.value} <span className="text-xs text-brand-muted font-normal">({item.notes})</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </InfoCard>
                <InfoCard title="Summary - Decision-Making Data" description="Actionable recommendations based on project monitoring data to support strategic decision-making and mitigate risks.">
                     <table className="min-w-full">
                         <thead className="border-b-2 border-brand-border">
                             <tr>
                                <th className="pb-2 text-left text-sm font-semibold text-brand-secondary">Area</th>
                                <th className="pb-2 text-left text-sm font-semibold text-brand-secondary">Recommendation & Impact</th>
                            </tr>
                         </thead>
                        <tbody>
                             {projectStatusData.summary.decisionMaking.map(item => (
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
                { term: 'ISMS', definition: 'Information Security Management System' },
                { term: 'DLP', definition: 'Data Loss Prevention' },
            ]} />
        </div>
    );
};

export default BusinessSecurityPlanAlignment;
