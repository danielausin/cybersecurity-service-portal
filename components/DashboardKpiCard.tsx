import React from 'react';
import { companyProfileData } from '../data/companyProfileData';
import { DashboardKpi, StrategicProject } from '../types';

interface DashboardKpiCardProps {
  kpi: DashboardKpi;
  onClick?: () => void;
}

const getProjectName = (id: string): string => {
    for (const category of companyProfileData.strategicProjects) {
        const found = category.projects.find(p => p.id === id);
        if (found) return found.project;
    }
    return id;
};

const DashboardKpiCard: React.FC<DashboardKpiCardProps> = ({ kpi, onClick }) => {
  const valueColor = kpi.value.includes('%') && parseFloat(kpi.value) >= 95 ? 'text-brand-success' :
                     kpi.value.includes('%') && parseFloat(kpi.value) < 80 ? 'text-brand-danger' :
                     'text-brand-primary';

  const cardContent = (
    <div className={`bg-brand-surface border border-brand-border rounded-lg p-6 flex flex-col h-full ${onClick ? 'group-hover:border-brand-primary transition-colors' : ''}`}>
      <div>
        <h3 className="text-md font-semibold text-brand-secondary mb-1">{kpi.title}</h3>
        <p className="text-xs text-brand-muted mb-4">{kpi.metric}</p>
      </div>
      <div className="my-auto py-4">
        <p className={`text-4xl font-bold ${valueColor} mb-2`}>{kpi.value}</p>
        <p className="text-sm text-brand-muted">{kpi.description}</p>
      </div>
      <div className="mt-auto pt-4 border-t border-brand-border">
        <h4 className="text-xs font-semibold text-brand-muted mb-2">Related Strategic Projects:</h4>
        <ul className="text-xs text-brand-primary space-y-1">
          {kpi.relatedProjects.map(id => (
            <li key={id}>- {getProjectName(id)} ({id})</li>
          ))}
        </ul>
      </div>
    </div>
  );

    if (onClick) {
    return (
        <div 
            onClick={onClick} 
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick()}
            className="w-full h-full group transition-transform transform hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary rounded-lg"
            role="button"
            tabIndex={0}
            aria-label={`View details for ${kpi.title}`}
        >
            {cardContent}
        </div>
    );
  }
  
  return <div className="h-full">{cardContent}</div>;
};

export default DashboardKpiCard;