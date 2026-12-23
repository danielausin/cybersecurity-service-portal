
import React, { useState } from 'react';
import { UserRole } from '../types';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  currentUserRole: UserRole;
  visibleNavItems: { [key: string]: boolean };
}

function BriefcaseIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
  );
}

function ChartBarIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
  );
}

function CurrencyDollarIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8v1m0 8v1m-4-6.5h8M12 21a9 9 0 110-18 9 9 0 010 18z"></path></svg>
  );
}

function LibraryIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"></path></svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a11.955 11.955 0 0118-8.944c0-2.222-.768-4.288-2.122-5.988z"></path></svg>
  );
}

function EyeIcon() {
    return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>;
}

function ServerIcon() {
    return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>;
}

function ScaleIcon() {
    return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>;
}

export const navItems = [
    { id: 'company-profile', label: 'Company Profile', icon: <BriefcaseIcon /> },
    {
      id: 'exposure-management',
      label: 'Exposure Management',
      icon: <EyeIcon />,
      children: [
        { id: 'vulnerability-management', label: 'Vulnerability Management', parent: 'exposure-management' },
        { id: 'attack-surface-management', label: 'Attack Surface Management', parent: 'exposure-management' },
        { id: 'defense-surface', label: 'Defense Surface', parent: 'exposure-management' },
        { id: 'iam', label: 'IAM', parent: 'exposure-management' },
      ]
    },
    {
      id: 'soc-operations',
      label: 'SOC Operations',
      icon: <ServerIcon />,
      children: [
        { id: 'monitoring-response', label: 'Monitoring & Response', parent: 'soc-operations' },
        { id: 'threat-intelligence', label: 'Threat Intelligence', parent: 'soc-operations' },
      ]
    },
    {
      id: 'resilience',
      label: 'Resilience',
      icon: <ShieldIcon />,
      children: [
        { id: 'benchmarking', label: 'Benchmarking', parent: 'resilience' },
        { id: 'financial-impact', label: 'Financial Impact', parent: 'resilience' },
      ]
    },
    {
      id: 'governance',
      label: 'Governance',
      icon: <ScaleIcon />,
      children: [
        { id: 'isms-maturity', label: 'ISMS Maturity', parent: 'governance' },
        { id: 'dora', label: 'DORA', parent: 'governance' },
      ]
    },
];

const dashboardNavItems = {
  [UserRole.StrategicCISO]: { id: 'dashboard-strategic-ciso', label: 'Strategic Dashboard' },
  [UserRole.TechnicalCISO]: { id: 'dashboard-technical-ciso', label: 'Technical Dashboard' },
  [UserRole.SecurityComplianceLead]: { id: 'dashboard-compliance-lead', label: 'Compliance Dashboard' },
};

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, currentUserRole, visibleNavItems }) => {
  const [openSections, setOpenSections] = useState<string[]>(['exposure-management', 'soc-operations', 'resilience', 'governance']);

  const toggleSection = (sectionId: string) => {
    setOpenSections(prev => 
      prev.includes(sectionId) ? prev.filter(id => id !== sectionId) : [...prev, sectionId]
    );
  };

  const NavItem: React.FC<{ item: any; isChild?: boolean }> = ({ item, isChild = false }) => {
    const isActive = activePage === item.id;
    if (!visibleNavItems[item.id]) return null;
    
    return (
      <li className={isChild ? 'pl-8' : ''}>
        <button
          onClick={() => setActivePage(item.id)}
          className={`flex items-center w-full text-left p-2 rounded-md transition-colors ${
            isActive
              ? 'bg-brand-primary text-brand-bg'
              : 'text-brand-muted hover:bg-brand-surface hover:text-brand-secondary'
          }`}
        >
          {!isChild && item.icon && <span className="mr-3">{item.icon}</span>}
          <span className="flex-1 text-sm font-medium">{item.label}</span>
        </button>
      </li>
    );
  };
  
  const dashboardItem = dashboardNavItems[currentUserRole];
  const dashboardIsVisible = visibleNavItems[dashboardItem.id] ?? true;
  
  return (
    <aside className="w-64 bg-brand-surface border-r border-brand-border p-4 flex flex-col">
      <nav className="flex-1 space-y-2">
        <ul className="space-y-1">
          {navItems.filter(item => !(item.id.includes('dashboard'))).map(item => {
            if (!item.children) {
              return <NavItem key={item.id} item={item} />;
            }
            if (!visibleNavItems[item.id]) return null;
            
            const isOpen = openSections.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  onClick={() => toggleSection(item.id)}
                  className="flex items-center w-full text-left p-2 rounded-md text-brand-muted hover:bg-brand-surface hover:text-brand-secondary"
                >
                  {item.icon && <span className="mr-3">{item.icon}</span>}
                  <span className="flex-1 text-sm font-medium">{item.label}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                {isOpen && (
                  <ul className="mt-1 space-y-1">
                    {item.children.map(child => <NavItem key={child.id} item={child} isChild />)}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
        <hr className="border-brand-border my-4" />
        <h3 className="px-2 text-xs font-semibold text-brand-muted uppercase tracking-wider">Dashboards</h3>
         <ul className="space-y-1">
            {dashboardIsVisible && (
              <button
                onClick={() => setActivePage(dashboardItem.id)}
                className={`flex items-center w-full text-left p-2 rounded-md transition-colors ${
                  activePage.startsWith('dashboard-')
                    ? 'bg-brand-primary text-brand-bg'
                    : 'text-brand-muted hover:bg-brand-surface hover:text-brand-secondary'
                }`}
              >
                <span className="mr-3"><ChartBarIcon /></span>
                <span className="flex-1 text-sm font-medium">{dashboardItem.label}</span>
              </button>
            )}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
