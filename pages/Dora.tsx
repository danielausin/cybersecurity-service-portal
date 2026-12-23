import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import DashboardKpiCard from '../components/DashboardKpiCard';
import TrendChart from '../components/TrendChart';
import { ictRiskManagementTrend, incidentReportingTrend, resilienceTestingTrend, thirdPartyRiskTrend, threatIntelSharingTrend } from '../data/doraData';
import { DashboardKpi } from '../types';

interface DoraDashboardProps {
  setActivePage: (page: string) => void;
}

const InfoCard: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
        <h3 className="text-xl font-semibold text-brand-secondary mb-4">{title}</h3>
        {children}
    </div>
);

const Dora: React.FC<DoraDashboardProps> = ({ setActivePage }) => {
    
    const ictRiskKpis: DashboardKpi[] = [
        { title: 'Risk Assessment Coverage', metric: 'Critical ICT Assets', value: `${ictRiskManagementTrend[ictRiskManagementTrend.length - 1]['Risk Assessment Coverage (%)']}%`, description: 'Target: > 95%', trendData: [], relatedProjects: ['GR01', 'GR02'] },
        { title: 'Risk Reviews Conducted', metric: 'Quarterly Reviews', value: '4', description: 'Target: 4', trendData: [], relatedProjects: ['GR01'] },
        { title: 'Vulnerabilities Remediated', metric: 'Count per Month', value: `${ictRiskManagementTrend[ictRiskManagementTrend.length - 1]['Vulnerabilities Remediated']}`, description: 'Target: Remediate all High/Critical within SLA', trendData: [], relatedProjects: ['OP01'] }
    ];

    const incidentReportingKpis: DashboardKpi[] = [
        { title: 'Mean Time to Detect (MTTD)', metric: 'Hours', value: `${incidentReportingTrend[incidentReportingTrend.length - 1]['MTTD (hrs)'].toFixed(2)}h`, description: 'Target: < 4h', trendData: [], relatedProjects: ['OP01', 'OP02'] },
        { title: 'Mean Time to Respond (MTTR)', metric: 'Hours', value: `${incidentReportingTrend[incidentReportingTrend.length - 1]['MTTR (hrs)'].toFixed(2)}h`, description: 'Target: < 8h', trendData: [], relatedProjects: ['OP01', 'OP02'] },
        { title: '% Incidents Reported On Time', metric: 'Compliance Rate', value: `${incidentReportingTrend[incidentReportingTrend.length - 1]['% Reported On Time'].toFixed(2)}%`, description: 'Target: > 99%', trendData: [], relatedProjects: ['GR01'] },
    ];

    const resilienceTestingKpis: DashboardKpi[] = [
        { title: 'TLPT Completion Rate', metric: 'Annual Goal', value: `${resilienceTestingTrend[resilienceTestingTrend.length - 1]['TLPT Completion Rate (%)'].toFixed(2)}%`, description: 'Target: 33% per year', trendData: [], relatedProjects: ['EC03'] },
        { title: 'Resilience Test Success Rate', metric: 'Success Rate', value: `${resilienceTestingTrend[resilienceTestingTrend.length - 1]['Resilience Test Success Rate (%)'].toFixed(2)}%`, description: 'Target: > 95%', trendData: [], relatedProjects: ['GR04'] },
        { title: 'Critical Systems Tested', metric: 'Annual Goal', value: `${resilienceTestingTrend[resilienceTestingTrend.length - 1]['Critical Systems Tested (%)'].toFixed(2)}%`, description: 'Target: > 90%', trendData: [], relatedProjects: ['EC03', 'GR04'] },
    ];
    
    const thirdPartyRiskKpis: DashboardKpi[] = [
        { title: '% Critical ICT Providers Assessed', metric: 'Assessment Coverage', value: `${thirdPartyRiskTrend[thirdPartyRiskTrend.length - 1]['% Critical ICT Providers Assessed'].toFixed(2)}%`, description: 'Target: > 95%', trendData: [], relatedProjects: ['GR02'] },
        { title: '# Subcontracting Arrangements Monitored', metric: 'Count', value: `${thirdPartyRiskTrend[thirdPartyRiskTrend.length - 1]['# Subcontracting Arrangements Monitored']}`, description: 'Target: Monitor all', trendData: [], relatedProjects: ['GR02'] },
        { title: 'SLA Compliance Rate', metric: 'Vendor Performance', value: `${thirdPartyRiskTrend[thirdPartyRiskTrend.length - 1]['SLA Compliance Rate (%)'].toFixed(2)}%`, description: 'Target: > 98%', trendData: [], relatedProjects: ['GR02'] },
    ];

    const threatIntelKpis: DashboardKpi[] = [
        { title: 'Participation in EU Networks', metric: 'Status', value: 'Active', description: 'Target: Active', trendData: [], relatedProjects: [] },
        { title: 'Threat Indicators Shared', metric: 'Quarterly', value: `${threatIntelSharingTrend.slice(-3).reduce((sum, item) => sum + item['Threat Indicators Shared'], 0)}`, description: 'Target: Increase YoY', trendData: [], relatedProjects: [] },
        { title: 'Integration Time', metric: 'Hours', value: `${threatIntelSharingTrend[threatIntelSharingTrend.length - 1]['Integration Time (hrs)'].toFixed(1)}h`, description: 'Target: < 24h', trendData: [], relatedProjects: ['OP01'] },
    ];

    return (
        <div className="space-y-6">
            <Breadcrumbs
                path={['Home', 'DORA']}
                setActivePage={setActivePage}
                pageIdMap={{ 'Home': 'company-profile' }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary">Digital Operational Resilience Act (DORA) Dashboard</h1>
            <p className="text-brand-muted -mt-5 mb-6">This dashboard provides an overview of mandatory performance and resilience metrics required under DORA, categorized by the five core pillars of compliance.</p>
            
            <InfoCard title="1. ICT Risk Management">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {ictRiskKpis.map(kpi => <DashboardKpiCard key={kpi.title} kpi={kpi} onClick={() => setActivePage('dora-ict-risk-management')} />)}
                </div>
                <TrendChart data={ictRiskManagementTrend} title="ICT Risk Management Monthly Trend" lines={[
                    { dataKey: 'Risk Assessment Coverage (%)', name: 'Coverage (%)', stroke: '#58A6FF' },
                    { dataKey: 'Vulnerabilities Remediated', name: 'Vulns Remediated', stroke: '#3FB950' },
                ]} />
            </InfoCard>

             <InfoCard title="2. Incident Reporting">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {incidentReportingKpis.map(kpi => <DashboardKpiCard key={kpi.title} kpi={kpi} onClick={() => setActivePage('dora-incident-reporting')} />)}
                </div>
                <TrendChart data={incidentReportingTrend} title="Incident Reporting Monthly Trend" lines={[
                    { dataKey: 'MTTD (hrs)', name: 'MTTD (hrs)', stroke: '#D29922' },
                    { dataKey: 'MTTR (hrs)', name: 'MTTR (hrs)', stroke: '#F85149' },
                    { dataKey: '% Reported On Time', name: 'Reported on Time (%)', stroke: '#58A6FF' },
                ]} />
            </InfoCard>

            <InfoCard title="3. Digital Operational Resilience Testing">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {resilienceTestingKpis.map(kpi => <DashboardKpiCard key={kpi.title} kpi={kpi} onClick={() => setActivePage('dora-digital-operational-resilience-testing')} />)}
                </div>
                <TrendChart data={resilienceTestingTrend} title="Resilience Testing Monthly Trend" lines={[
                    { dataKey: 'TLPT Completion Rate (%)', name: 'TLPT Completion (%)', stroke: '#58A6FF' },
                    { dataKey: 'Resilience Test Success Rate (%)', name: 'Test Success (%)', stroke: '#3FB950' },
                    { dataKey: 'Critical Systems Tested (%)', name: 'Systems Tested (%)', stroke: '#D29922' },
                ]} />
            </InfoCard>

            <InfoCard title="4. Third-Party Risk Management">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {thirdPartyRiskKpis.map(kpi => <DashboardKpiCard key={kpi.title} kpi={kpi} onClick={() => setActivePage('dora-third-party-risk-management')} />)}
                </div>
                <TrendChart data={thirdPartyRiskTrend} title="Third-Party Risk Monthly Trend" lines={[
                    { dataKey: '% Critical ICT Providers Assessed', name: 'Providers Assessed (%)', stroke: '#58A6FF' },
                    { dataKey: 'SLA Compliance Rate (%)', name: 'SLA Compliance (%)', stroke: '#3FB950' },
                ]} />
            </InfoCard>

            <InfoCard title="5. Threat Intelligence and Information Sharing">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {threatIntelKpis.map(kpi => <DashboardKpiCard key={kpi.title} kpi={kpi} onClick={() => setActivePage('dora-threat-intelligence-and-information-sharing')} />)}
                </div>
                <TrendChart data={threatIntelSharingTrend} title="Threat Intelligence Sharing Monthly Trend" lines={[
                    { dataKey: 'Threat Indicators Shared', name: 'Indicators Shared', stroke: '#58A6FF' },
                    { dataKey: 'Integration Time (hrs)', name: 'Integration Time (hrs)', stroke: '#D29922' },
                ]} />
            </InfoCard>

        </div>
    );
};

export default Dora;
