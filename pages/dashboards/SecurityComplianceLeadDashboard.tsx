
import React from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import DashboardKpiCard from '../../components/DashboardKpiCard';
import TrendChart from '../../components/TrendChart';
import { securityComplianceLeadKpis } from '../../data/dashboardData';

interface SecurityComplianceLeadDashboardProps {
  setActivePage: (page: string) => void;
}

const SecurityComplianceLeadDashboard: React.FC<SecurityComplianceLeadDashboardProps> = ({ setActivePage }) => {
    const trendChartLines = [{ dataKey: 'value', name: 'Value', stroke: '#58A6FF' }];

    return (
        <div className="space-y-6">
            <Breadcrumbs
                path={['Home', 'Dashboards', 'Security Compliance & Governance Lead']}
                setActivePage={setActivePage}
                pageIdMap={{
                    'Home': 'company-profile',
                    'Dashboards': 'dashboard-compliance-lead'
                }}
            />
            <h1 className="text-2xl font-bold text-brand-secondary">Security Compliance & Governance Lead Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {securityComplianceLeadKpis.map((kpi) => (
                    <DashboardKpiCard key={kpi.title} kpi={kpi} />
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {securityComplianceLeadKpis.slice(0, 4).map((kpi) => (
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

export default SecurityComplianceLeadDashboard;
