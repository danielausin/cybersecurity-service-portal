import React from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import TrendChart from '../../components/TrendChart';
import { incidentReportingTrend } from '../../data/doraData';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 animate-fade-in">
        <h3 className="text-lg font-semibold text-brand-secondary mb-4">{title}</h3>
        <div className="overflow-x-auto">
            {children}
        </div>
    </div>
);

interface IncidentReportingProps {
  setActivePage: (page: string) => void;
}

const IncidentReporting: React.FC<IncidentReportingProps> = ({ setActivePage }) => {
    const latestData = incidentReportingTrend[incidentReportingTrend.length - 1];

    return (
        <div className="space-y-6">
            <Breadcrumbs
                path={['Home', 'DORA', 'Incident Reporting']}
                setActivePage={setActivePage}
                pageIdMap={{ 'Home': 'company-profile', 'DORA': 'dora' }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary">Incident Reporting</h1>
            <p className="text-brand-muted -mt-5 mb-6">Analysis of incident detection, response, and regulatory reporting timelines.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Mean Time to Detect (MTTD)</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['MTTD (hrs)'].toFixed(2)} hrs</p>
                    <p className="text-xs text-brand-muted">Target: &lt; 4 hrs</p>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">Mean Time to Respond (MTTR)</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['MTTR (hrs)'].toFixed(2)} hrs</p>
                    <p className="text-xs text-brand-muted">Target: &lt; 8 hrs</p>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-lg p-6 text-center">
                    <h4 className="text-brand-muted text-sm font-semibold">% Reported On Time</h4>
                    <p className="text-3xl font-bold text-brand-primary mt-2">{latestData['% Reported On Time'].toFixed(2)}%</p>
                     <p className="text-xs text-brand-muted">Target: &gt; 99%</p>
                </div>
            </div>

            <InfoCard title="Mean Time to Detect (MTTD) Trend">
                <TrendChart data={incidentReportingTrend} title="" lines={[
                    { dataKey: 'MTTD (hrs)', name: 'MTTD (hrs)', stroke: '#D29922' },
                ]} />
            </InfoCard>
            
            <InfoCard title="Mean Time to Respond (MTTR) Trend">
                <TrendChart data={incidentReportingTrend} title="" lines={[
                     { dataKey: 'MTTR (hrs)', name: 'MTTR (hrs)', stroke: '#F85149' },
                ]} />
            </InfoCard>
            
            <InfoCard title="Regulatory Reporting Compliance Trend">
                 <TrendChart data={incidentReportingTrend} title="" lines={[
                    { dataKey: '% Reported On Time', name: 'Reported on Time (%)', stroke: '#58A6FF' },
                ]} />
            </InfoCard>

        </div>
    );
};

export default IncidentReporting;
