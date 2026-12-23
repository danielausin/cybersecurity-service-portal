
import React from 'react';
import { KpiData } from '../types';

interface KpiCardProps {
  kpi: KpiData;
}

const KpiCard: React.FC<KpiCardProps> = ({ kpi }) => {
  const valueColor = kpi.value.includes('%') && parseFloat(kpi.value) >= 80 ? 'text-brand-success' : kpi.value.includes('%') && parseFloat(kpi.value) < 50 ? 'text-brand-danger' : 'text-brand-primary';

  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6 flex flex-col h-full">
      <h3 className="text-md font-semibold text-brand-secondary mb-1">{kpi.title}</h3>
      <p className="text-xs text-brand-muted mb-4">{kpi.metric}</p>
      <div className="mt-auto">
        <p className={`text-4xl font-bold ${valueColor} mb-2`}>{kpi.value}</p>
        <p className="text-sm text-brand-muted">{kpi.description}</p>
      </div>
    </div>
  );
};

export default KpiCard;
