
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import Sidebar, { navItems } from './components/Sidebar';
import VulnerabilityManagement from './pages/VulnerabilityManagement';
import MonitoringResponse from './pages/MonitoringResponse';
import ThreatIntelligence from './pages/ThreatIntelligence';
import IsmsMaturity from './pages/IsmsMaturity';
import CompanyProfile from './pages/CompanyProfile';
import StrategicCisoDashboard from './pages/dashboards/StrategicCisoDashboard';
import TechnicalCisoDashboard from './pages/dashboards/TechnicalCisoDashboard';
import SecurityComplianceLeadDashboard from './pages/dashboards/SecurityComplianceLeadDashboard';
import AttackSurfaceManagement from './pages/AttackSurfaceManagement';
import DefenseSurface from './pages/DefenseSurface';
import BusinessSecurityPlanAlignment from './pages/BusinessSecurityPlanAlignment';
import ExecutiveBoardCybersecurityLiteracy from './pages/ExecutiveBoardCybersecurityLiteracy';
import RegulatoryComplianceAttestation from './pages/RegulatoryComplianceAttestation';
import BusinessRiskExposureReduction from './pages/BusinessRiskExposureReduction';
import SecurityInvestmentRoi from './pages/SecurityInvestmentRoi';
import MeanTimeToRecover from './pages/MeanTimeToRecover';
import CriticalAssetControlCoverage from './pages/CriticalAssetControlCoverage';
import StrategicRegulatoryNonConformities from './pages/StrategicRegulatoryNonConformities';
import RegulatoryComplianceGap from './pages/RegulatoryComplianceGap';
import AuditsWithoutCriticalFindings from './pages/AuditsWithoutCriticalFindings';
import Dora from './pages/Dora';
import IctRiskManagement from './pages/dora/IctRiskManagement';
import IncidentReporting from './pages/dora/IncidentReporting';
import DigitalOperationalResilienceTesting from './pages/dora/DigitalOperationalResilienceTesting';
import ThirdPartyRiskManagement from './pages/dora/ThirdPartyRiskManagement';
import ThreatIntelligenceAndInformationSharing from './pages/dora/ThreatIntelligenceAndInformationSharing';
import Benchmarking from './pages/Benchmarking';
import FinancialImpact from './pages/FinancialImpact';
import Iam from './pages/Iam';
import { UserRole } from './types';
import AIAgent from './components/AIAgent';
import Chatbot from './components/Chatbot';

const App: React.FC = () => {
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>(UserRole.StrategicCISO);
  const [activePage, setActivePage] = useState<string>('company-profile');
  const [isAIAgentOpen, setIsAIAgentOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const initialVisibility = useMemo(() => navItems.reduce((acc, item) => {
    acc[item.id] = true;
    if (item.children) {
      item.children.forEach(child => {
        acc[child.id] = true;
      });
    }
    return acc;
  }, {} as { [key: string]: boolean }), []);

  const [visibleNavItems, setVisibleNavItems] = useState<{ [key: string]: boolean }>(initialVisibility);

  const handleNavItemVisibilityChange = (itemId: string, isVisible: boolean) => {
    setVisibleNavItems(prev => ({ ...prev, [itemId]: isVisible }));
  };

  useEffect(() => {
    if (activePage.startsWith('dashboard-')) {
      switch (currentUserRole) {
        case UserRole.StrategicCISO:
          setActivePage('dashboard-strategic-ciso');
          break;
        case UserRole.TechnicalCISO:
          setActivePage('dashboard-technical-ciso');
          break;
        case UserRole.SecurityComplianceLead:
          setActivePage('dashboard-compliance-lead');
          break;
      }
    }
  }, [currentUserRole, activePage]);

  const renderContent = () => {
    switch (activePage) {
      case 'company-profile':
        return <CompanyProfile />;
      case 'dashboard-strategic-ciso':
        return <StrategicCisoDashboard setActivePage={setActivePage} />;
      case 'dashboard-technical-ciso':
        return <TechnicalCisoDashboard setActivePage={setActivePage} />;
      case 'dashboard-compliance-lead':
        return <SecurityComplianceLeadDashboard setActivePage={setActivePage} />;
      case 'business-security-plan-alignment':
        return <BusinessSecurityPlanAlignment setActivePage={setActivePage} />;
      case 'executive-board-cybersecurity-literacy':
        return <ExecutiveBoardCybersecurityLiteracy setActivePage={setActivePage} />;
      case 'regulatory-compliance-attestation':
        return <RegulatoryComplianceAttestation setActivePage={setActivePage} />;
      case 'business-risk-exposure-reduction':
        return <BusinessRiskExposureReduction setActivePage={setActivePage} />;
      case 'security-investment-roi':
        return <SecurityInvestmentRoi setActivePage={setActivePage} />;
      case 'mean-time-to-recover':
        return <MeanTimeToRecover setActivePage={setActivePage} />;
      case 'critical-asset-control-coverage':
        return <CriticalAssetControlCoverage setActivePage={setActivePage} />;
      case 'strategic-regulatory-non-conformities':
        return <StrategicRegulatoryNonConformities setActivePage={setActivePage} />;
      case 'regulatory-compliance-gap':
        return <RegulatoryComplianceGap setActivePage={setActivePage} />;
      case 'audits-without-critical-findings':
        return <AuditsWithoutCriticalFindings setActivePage={setActivePage} />;
      case 'vulnerability-management':
        return <VulnerabilityManagement />;
      case 'attack-surface-management':
        return <AttackSurfaceManagement />;
      case 'defense-surface':
        return <DefenseSurface />;
      case 'monitoring-response':
        return <MonitoringResponse />;
      case 'threat-intelligence':
        return <ThreatIntelligence />;
      case 'financial-impact':
        return <FinancialImpact />;
      case 'isms-maturity':
        return <IsmsMaturity />;
      case 'iam':
        return <Iam />;
      case 'dora':
        return <Dora setActivePage={setActivePage} />;
      case 'dora-ict-risk-management':
        return <IctRiskManagement setActivePage={setActivePage} />;
      case 'dora-incident-reporting':
        return <IncidentReporting setActivePage={setActivePage} />;
      case 'dora-digital-operational-resilience-testing':
        return <DigitalOperationalResilienceTesting setActivePage={setActivePage} />;
      case 'dora-third-party-risk-management':
        return <ThirdPartyRiskManagement setActivePage={setActivePage} />;
      case 'dora-threat-intelligence-and-information-sharing':
        return <ThreatIntelligenceAndInformationSharing setActivePage={setActivePage} />;
      case 'benchmarking':
        return <Benchmarking />;
      default:
        return <CompanyProfile />;
    }
  };

  return (
    <div className="flex h-screen font-sans">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        currentUserRole={currentUserRole} 
        visibleNavItems={visibleNavItems} 
      />
      <div className="flex flex-col flex-1">
        <Header 
          currentUserRole={currentUserRole} 
          setCurrentUserRole={setCurrentUserRole}
          visibleNavItems={visibleNavItems}
          onNavItemVisibilityChange={handleNavItemVisibilityChange}
          onOpenAIAgent={() => setIsAIAgentOpen(true)}
          onOpenChatbot={() => setIsChatbotOpen(true)}
        />
        <main className="flex-1 p-6 overflow-y-auto bg-brand-bg">
          {renderContent()}
        </main>
      </div>
      {isAIAgentOpen && <AIAgent onClose={() => setIsAIAgentOpen(false)} />}
      {isChatbotOpen && <Chatbot 
        onClose={() => setIsChatbotOpen(false)} 
        setActivePage={(pageId) => {
            setActivePage(pageId);
            setIsChatbotOpen(false);
        }}
      />}
    </div>
  );
};

export default App;
