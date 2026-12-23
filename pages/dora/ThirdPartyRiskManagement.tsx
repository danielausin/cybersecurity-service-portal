import React from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import TrendChart from '../../components/TrendChart';
import { thirdPartyRiskTrend } from '../../data/doraData';
import { threatIntelligenceData } from '../../data/threatIntelligenceData';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; description?: string }> = ({ title, children, description }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 animate-fade-in">
        <h3 className="text-lg font-semibold text-brand-secondary mb-2">{title}</h3>
        {description && <p className="text-sm text-brand-muted mb-4">{description}</p>}
        <div className="overflow-x-auto">
            {children}
        </div>
    </div>
);

interface ThirdPartyRiskManagementProps {
  setActivePage: (page: string) => void;
}

const ThirdPartyRiskManagement: React.FC<ThirdPartyRiskManagementProps> = ({ setActivePage }) => {
    const latestData = thirdPartyRiskTrend[thirdPartyRiskTrend.length - 1];

    return (
        <div className="space-y-6">
            <Breadcrumbs
                path={['Home', 'DORA', 'Third-Party Risk Management']}
                setActivePage={setActivePage}
                pageIdMap={{ 'Home': 'company-profile', 'DORA': 'dora' }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary">Third-Party Risk Management</h1>
            <p className="text-brand-muted -mt-5 mb-6">Monitoring and assessment of critical third-party ICT providers and subcontracting arrangements.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Critical ICT Providers Assessed</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['% Critical ICT Providers Assessed'].toFixed(2)}%</p>
                    <p className="text-xs text-brand-muted">Target: &gt; 95%</p>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Subcontracting Arrangements</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['# Subcontracting Arrangements Monitored']}</p>
                    <p className="text-xs text-brand-muted">Target: Monitor All</p>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">SLA Compliance Rate</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['SLA Compliance Rate (%)'].toFixed(2)}%</p>
                     <p className="text-xs text-brand-muted">Target: &gt; 98%</p>
                </div>
            </div>

            <InfoCard title="Third-Party Risk Monthly Trend">
                <TrendChart data={thirdPartyRiskTrend} title="" lines={[
                    { dataKey: '% Critical ICT Providers Assessed', name: 'Providers Assessed (%)', stroke: '#58A6FF' },
                    { dataKey: 'SLA Compliance Rate (%)', name: 'SLA Compliance (%)', stroke: '#3FB950' },
                ]} />
            </InfoCard>

            <InfoCard title="Third-Party Provider Security Analysis Status" description="This table shows the status of security analyses for key third-party providers, including their maturity scores and a summary of findings.">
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
            </InfoCard>
        </div>
    );
};

export default ThirdPartyRiskManagement;
