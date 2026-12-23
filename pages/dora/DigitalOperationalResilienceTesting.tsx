import React from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import TrendChart from '../../components/TrendChart';
import { resilienceTestingTrend } from '../../data/doraData';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 animate-fade-in">
        <h3 className="text-lg font-semibold text-brand-secondary mb-4">{title}</h3>
        <div className="overflow-x-auto">
            {children}
        </div>
    </div>
);

interface DigitalOperationalResilienceTestingProps {
  setActivePage: (page: string) => void;
}

const DigitalOperationalResilienceTesting: React.FC<DigitalOperationalResilienceTestingProps> = ({ setActivePage }) => {
    const latestData = resilienceTestingTrend[resilienceTestingTrend.length - 1];

    return (
        <div className="space-y-6">
            <Breadcrumbs
                path={['Home', 'DORA', 'Digital Operational Resilience Testing']}
                setActivePage={setActivePage}
                pageIdMap={{ 'Home': 'company-profile', 'DORA': 'dora' }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary">Digital Operational Resilience Testing</h1>
            <p className="text-brand-muted -mt-5 mb-6">Tracking the progress and success of mandatory resilience testing programs.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">TLPT Completion Rate</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['TLPT Completion Rate (%)'].toFixed(2)}%</p>
                    <p className="text-xs text-brand-muted">Target: 33% / year</p>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Resilience Test Success Rate</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['Resilience Test Success Rate (%)'].toFixed(2)}%</p>
                    <p className="text-xs text-brand-muted">Target: &gt; 95%</p>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Critical Systems Tested</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['Critical Systems Tested (%)'].toFixed(2)}%</p>
                     <p className="text-xs text-brand-muted">Target: &gt; 90% annually</p>
                </div>
            </div>

            <InfoCard title="Threat-Led Penetration Testing (TLPT) Completion Rate">
                <TrendChart data={resilienceTestingTrend} title="" lines={[
                    { dataKey: 'TLPT Completion Rate (%)', name: 'TLPT Completion (%)', stroke: '#58A6FF' },
                ]} />
            </InfoCard>

            <InfoCard title="Resilience Test Success Rate">
                 <TrendChart data={resilienceTestingTrend} title="" lines={[
                    { dataKey: 'Resilience Test Success Rate (%)', name: 'Test Success (%)', stroke: '#3FB950' },
                ]} />
            </InfoCard>

            <InfoCard title="Critical Systems Tested Annually">
                <TrendChart data={resilienceTestingTrend} title="" lines={[
                    { dataKey: 'Critical Systems Tested (%)', name: 'Systems Tested (%)', stroke: '#D29922' },
                ]} />
            </InfoCard>

        </div>
    );
};

export default DigitalOperationalResilienceTesting;
