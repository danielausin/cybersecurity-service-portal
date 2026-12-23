import React from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import TrendChart from '../../components/TrendChart';
import { threatIntelSharingTrend } from '../../data/doraData';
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

interface ThreatIntelligenceAndInformationSharingProps {
  setActivePage: (page: string) => void;
}

const ThreatIntelligenceAndInformationSharing: React.FC<ThreatIntelligenceAndInformationSharingProps> = ({ setActivePage }) => {
    const latestData = threatIntelSharingTrend[threatIntelSharingTrend.length - 1];
    const quarterlyShared = threatIntelSharingTrend.slice(-3).reduce((sum, item) => sum + item['Threat Indicators Shared'], 0);

    return (
        <div className="space-y-6">
            <Breadcrumbs
                path={['Home', 'DORA', 'Threat Intelligence & Information Sharing']}
                setActivePage={setActivePage}
                pageIdMap={{ 'Home': 'company-profile', 'DORA': 'dora' }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary">Threat Intelligence & Information Sharing</h1>
            <p className="text-brand-muted -mt-5 mb-6">Monitoring of threat intelligence consumption, sharing, and integration effectiveness.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Participation in EU Networks</h4>
                    <p className="text-3xl font-bold text-brand-success mt-2">Active</p>
                    <p className="text-xs text-brand-muted">Target: Active</p>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Threat Indicators Shared (Quarterly)</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{quarterlyShared}</p>
                    <p className="text-xs text-brand-muted">Target: Increase YoY</p>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Integration Time</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['Integration Time (hrs)'].toFixed(1)} hrs</p>
                     <p className="text-xs text-brand-muted">Target: &lt; 24 hrs</p>
                </div>
            </div>

            <InfoCard title="Threat Intelligence Sharing Monthly Trend">
                <TrendChart data={threatIntelSharingTrend} title="" lines={[
                    { dataKey: 'Threat Indicators Shared', name: 'Indicators Shared', stroke: '#58A6FF' },
                    { dataKey: 'Integration Time (hrs)', name: 'Integration Time (hrs)', stroke: '#D29922' },
                ]} />
            </InfoCard>

            <InfoCard title="Proactive Threat Hunting Metrics" description="This table shows metrics related to proactive threat hunting activities based on the consumed threat intelligence.">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    <div>
                        <p className="text-brand-muted text-sm font-semibold uppercase">IOCs Tracked</p>
                        <p className="text-3xl font-bold text-brand-primary mt-2">{threatIntelligenceData.proactiveHuntMetrics.iocs}</p>
                    </div>
                     <div>
                        <p className="text-brand-muted text-sm font-semibold uppercase">IOAs Tracked</p>
                        <p className="text-3xl font-bold text-brand-primary mt-2">{threatIntelligenceData.proactiveHuntMetrics.ioas}</p>
                    </div>
                     <div>
                        <p className="text-brand-muted text-sm font-semibold uppercase">Hunts in Progress</p>
                        <p className="text-3xl font-bold text-brand-primary mt-2">{threatIntelligenceData.proactiveHuntMetrics.campaignsInProgress}</p>
                    </div>
                     <div>
                        <p className="text-brand-muted text-sm font-semibold uppercase">Hunts Completed</p>
                        <p className="text-3xl font-bold text-brand-primary mt-2">{threatIntelligenceData.proactiveHuntMetrics.campaignsCompleted}</p>
                    </div>
                </div>
            </InfoCard>

        </div>
    );
};

export default ThreatIntelligenceAndInformationSharing;
