import React from 'react';
import { UserRole, KpiData } from '../types';
import KpiCard from '../components/KpiCard';
import TrendChart from '../components/TrendChart';
import { strategicCisoKpis, technicalCisoKpis, complianceLeadKpis } from '../data/kpiData';

interface DashboardProps {
  role: UserRole;
}

const Dashboard: React.FC<DashboardProps> = ({ role }) => {
  let kpis: KpiData[] = [];
  let title = '';

  switch (role) {
    case UserRole.StrategicCISO:
      kpis = strategicCisoKpis;
      title = 'Strategic CISO Dashboard';
      break;
    case UserRole.TechnicalCISO:
      kpis = technicalCisoKpis;
      title = 'Technical CISO Dashboard';
      break;
    case UserRole.SecurityComplianceLead:
      kpis = complianceLeadKpis;
      title = 'Security Compliance & Governance Dashboard';
      break;
  }

  const trendChartLines = [{ dataKey: 'value', name: 'Value', stroke: '#58A6FF' }];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-brand-secondary">{title}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.title} kpi={kpi} />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {kpis.slice(0, 4).map((kpi) => (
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

export default Dashboard;