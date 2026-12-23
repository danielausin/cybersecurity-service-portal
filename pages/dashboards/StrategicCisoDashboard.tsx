
import React from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import DashboardKpiCard from '../../components/DashboardKpiCard';
import TrendChart from '../../components/TrendChart';
import { strategicCisoKpis } from '../../data/dashboardData';

interface StrategicCisoDashboardProps {
  setActivePage: (page: string) => void;
}

const StrategicCisoDashboard: React.FC<StrategicCisoDashboardProps> = ({ setActivePage }) => {
    const trendChartLines = [{ dataKey: 'value', name: 'Value', stroke: '#58A6FF' }];

    return (
        <div className="space-y-6">
            <Breadcrumbs
                path={['Home', 'Dashboards', 'Strategic CISO']}
                setActivePage={setActivePage}
                pageIdMap={{
                    'Home': 'company-profile',
                    'Dashboards': 'dashboard-strategic-ciso'
                }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary">Strategic CISO Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {strategicCisoKpis.map((kpi) => (
                    <DashboardKpiCard 
                        key={kpi.title} 
                        kpi={kpi} 
                        onClick={
                            kpi.title === 'Business & Security Plan Alignment'
                            ? () => setActivePage('business-security-plan-alignment')
                            : kpi.title === 'Executive/Board Cybersecurity Literacy'
                            ? () => setActivePage('executive-board-cybersecurity-literacy')
                            : kpi.title === 'Regulatory & Compliance Attestation'
                            ? () => setActivePage('regulatory-compliance-attestation')
                            : kpi.title === 'Business Risk Exposure Reduction'
                            ? () => setActivePage('business-risk-exposure-reduction')
                            : kpi.title === 'Security Investment ROI'
                            ? () => setActivePage('security-investment-roi')
                            : kpi.title === 'Mean Time to Recover (MTTR)'
                            ? () => setActivePage('mean-time-to-recover')
                            : kpi.title === 'Critical Asset Control Coverage'
                            ? () => setActivePage('critical-asset-control-coverage')
                            : kpi.title === 'Strategic Regulatory Non-Conformities'
                            ? () => setActivePage('strategic-regulatory-non-conformities')
                            : undefined
                        }
                    />
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {strategicCisoKpis.slice(0, 4).map((kpi) => (
                    <TrendChart
                        key={kpi.title}
                        data={kpi.trendData}
                        title={`${kpi.title} - Monthly Trend`}
                        lines={trendChartLines}
                    />
                ))}
            </div>
        </div>
    );
};

export default StrategicCisoDashboard;
