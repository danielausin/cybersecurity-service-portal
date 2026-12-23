
import React from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import DashboardKpiCard from '../../components/DashboardKpiCard';
import TrendChart from '../../components/TrendChart';
import { technicalCisoKpis } from '../../data/dashboardData';

interface TechnicalCisoDashboardProps {
  setActivePage: (page: string) => void;
}

const TechnicalCisoDashboard: React.FC<TechnicalCisoDashboardProps> = ({ setActivePage }) => {
    const trendChartLines = [{ dataKey: 'value', name: 'Value', stroke: '#58A6FF' }];

    return (
        <div className="space-y-6">
            <Breadcrumbs
                path={['Home', 'Dashboards', 'Technical CISO']}
                setActivePage={setActivePage}
                pageIdMap={{
                    'Home': 'company-profile',
                    'Dashboards': 'dashboard-technical-ciso'
                }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary">Technical CISO Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {technicalCisoKpis.map((kpi) => (
                    <DashboardKpiCard 
                        key={kpi.title} 
                        kpi={kpi} 
                        onClick={
                            kpi.title === 'Regulatory Compliance Gap'
                            ? () => setActivePage('regulatory-compliance-gap')
                            : kpi.title === 'Audits Without Critical Findings'
                            ? () => setActivePage('audits-without-critical-findings')
                            : undefined
                        } />
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {technicalCisoKpis.slice(0, 4).map((kpi) => (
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

export default TechnicalCisoDashboard;
