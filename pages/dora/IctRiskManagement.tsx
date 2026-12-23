import React from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import { threatIntelligenceData } from '../../data/threatIntelligenceData';
import { ictRiskReviews, vulnerabilityRemediations } from '../../data/doraData';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; description?: string }> = ({ title, children, description }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 animate-fade-in">
        <h3 className="text-lg font-semibold text-brand-secondary mb-2">{title}</h3>
        {description && <p className="text-sm text-brand-muted mb-4">{description}</p>}
        <div className="overflow-x-auto">
            {children}
        </div>
    </div>
);

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const colorClasses: { [key: string]: string } = {
        'Completed': 'bg-green-100 text-green-800',
        'In Progress': 'bg-blue-100 text-blue-800',
        'Pending': 'bg-yellow-100 text-yellow-800',
        'Remediated': 'bg-green-100 text-green-800',
        'Overdue': 'bg-red-100 text-red-800',
    };
    return (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${colorClasses[status] || 'bg-gray-100 text-gray-800'}`}>
            {status}
        </span>
    );
};

const CheckIcon: React.FC<{ checked: boolean }> = ({ checked }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${checked ? 'text-brand-success' : 'text-brand-danger'}`} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

interface IctRiskManagementProps {
  setActivePage: (page: string) => void;
}

const IctRiskManagement: React.FC<IctRiskManagementProps> = ({ setActivePage }) => {
    const criticalAssets = threatIntelligenceData.ismsCriticalAssets;

    return (
        <div className="space-y-6">
            <Breadcrumbs
                path={['Home', 'DORA', 'ICT Risk Management']}
                setActivePage={setActivePage}
                pageIdMap={{ 'Home': 'company-profile', 'DORA': 'dora' }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary">ICT Risk Management</h1>
            <p className="text-brand-muted -mt-5 mb-6">Detailed analysis of risk assessments, reviews, and vulnerability remediation for critical ICT assets.</p>

            <InfoCard
                title="Critical ICT Asset Risk Assessment Coverage"
                description="List of critical assets and the status of their risk analysis, along with their security posture based on associated cyberattack campaigns and TTPs."
            >
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Asset Name</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Service Line</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Relevant Campaigns & TTPs</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Risk Analysis Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {criticalAssets.map(asset => (
                            <tr key={asset.name}>
                                <td className="px-3 py-4 text-sm font-semibold text-brand-secondary">{asset.name}</td>
                                <td className="px-3 py-4 text-sm text-brand-muted capitalize">{asset.serviceLine}</td>
                                <td className="px-3 py-4 text-sm text-brand-muted">{[...asset.campaigns, ...asset.ttps].join(', ')}</td>
                                <td className="px-3 py-4 text-sm"><StatusBadge status={asset.riskAnalysisStatus || 'Pending'} /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </InfoCard>

            <InfoCard
                title="ICT Risk Review History (Last 10)"
                description="List of the last 10 risk analyses performed and the resulting security posture, including technology coverage, vulnerability scores, and detection maturity."
            >
                <table className="min-w-full divide-y divide-brand-border">
                    <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Asset Name</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Review Date</th>
                            <th className="px-3 py-3 text-center text-xs font-medium text-brand-muted uppercase">EDR</th>
                            <th className="px-3 py-3 text-center text-xs font-medium text-brand-muted uppercase">VM</th>
                            <th className="px-3 py-3 text-center text-xs font-medium text-brand-muted uppercase">Inventoried</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Top CVSS</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Exposure Score</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Detection Maturity</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {ictRiskReviews.map(review => (
                             <tr key={review.assetName}>
                                <td className="px-3 py-4 text-sm font-semibold text-brand-secondary">{review.assetName}</td>
                                <td className="px-3 py-4 text-sm text-brand-muted">{review.reviewDate}</td>
                                <td className="px-3 py-4 text-sm text-center"><CheckIcon checked={review.edr} /></td>
                                <td className="px-3 py-4 text-sm text-center"><CheckIcon checked={review.vm} /></td>
                                <td className="px-3 py-4 text-sm text-center"><CheckIcon checked={review.inventoried} /></td>
                                <td className="px-3 py-4 text-sm text-brand-warning font-semibold">{review.topCvss.toFixed(1)}</td>
                                <td className="px-3 py-4 text-sm text-brand-primary font-semibold">{review.exposureScoring}</td>
                                <td className="px-3 py-4 text-sm text-brand-success font-semibold">{review.detectionMaturity}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </InfoCard>

            <InfoCard
                title="Identified Vulnerabilities Remediated within SLA"
                description="List of projects associated with critical assets with vulnerabilities, including their CVSS score, patch availability, and remediation time according to SLA."
            >
                <div className="mb-4 p-3 bg-brand-bg rounded-md text-sm border border-brand-border grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div><strong>Critical:</strong> <span className="text-brand-primary">1 day</span></div>
                    <div><strong>High:</strong> <span className="text-brand-primary">3 days</span></div>
                    <div><strong>Medium:</strong> <span className="text-brand-primary">7 days</span></div>
                    <div><strong>Low:</strong> <span className="text-brand-primary">30 days</span></div>
                </div>
                <table className="min-w-full divide-y divide-brand-border">
                     <thead className="bg-brand-bg">
                        <tr>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Vulnerability & Asset</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Criticality</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Reported Date</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">SLA Deadline</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Remediation Date</th>
                            <th className="px-3 py-3 text-left text-xs font-medium text-brand-muted uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-brand-surface divide-y divide-brand-border">
                        {vulnerabilityRemediations.map(vuln => (
                            <tr key={vuln.vulnerabilityCode + vuln.assetName}>
                                <td className="px-3 py-4 text-sm font-semibold text-brand-secondary">{vuln.vulnerabilityCode} <span className="font-normal text-brand-muted">on {vuln.assetName}</span></td>
                                <td className="px-3 py-4 text-sm font-bold text-red-400">{vuln.criticality}</td>
                                <td className="px-3 py-4 text-sm text-brand-muted">{vuln.reportedDate}</td>
                                <td className="px-3 py-4 text-sm text-brand-warning">{vuln.remediationDeadline}</td>
                                <td className="px-3 py-4 text-sm text-brand-muted">{vuln.remediationDate || 'N/A'}</td>
                                <td className="px-3 py-4 text-sm"><StatusBadge status={vuln.status} /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </InfoCard>
        </div>
    );
};

export default IctRiskManagement;
