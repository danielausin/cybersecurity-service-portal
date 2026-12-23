
import React, { useState, useRef, useEffect } from 'react';
import { UserRole } from '../types';
import { navItems } from './Sidebar';

interface HeaderProps {
  currentUserRole: UserRole;
  setCurrentUserRole: (role: UserRole) => void;
  visibleNavItems: { [key: string]: boolean };
  onNavItemVisibilityChange: (itemId: string, isVisible: boolean) => void;
  onOpenAIAgent: () => void;
  onOpenChatbot: () => void;
}

const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-muted" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-muted" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
);

const QuestionMarkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.546-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const BookOpenIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
);

const CogIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066 2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const AiIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
        <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 001.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
        <path d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V8a1 1 0 10-2 0v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1h2a1 1 0 100-2H5z" />
    </svg>
);

const ChatbotIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
    </svg>
);


const DocsContent: React.FC = () => (
    <div className="space-y-6 text-sm text-brand-muted leading-relaxed">
        <div>
            <h3 className="text-lg font-semibold text-brand-secondary mb-2 border-b border-brand-border pb-1">1. Executive Summary</h3>
            <p>CyberSecurity Service Portal is an analytics-focused prototype for internal service teams and enterprise security leaders. All data is synthetic. It delivers customizable dashboards, operational metrics, and transparent reporting—enabling organizations to visualize, track, and optimize the impact of their MDR and professional co-managed cybersecurity services. Vendor-agnostic by design, CyberSecurity Service Portal integrates across the security stack and consolidates visibility across threat exposure, attack surface, and defense surface. With enhanced transparency and data-driven insights, it helps teams align security operations with business priorities and customer needs, driving smarter decisions and more effective service outcomes.</p>
        </div>

        <div>
            <h3 className="text-lg font-semibold text-brand-secondary mb-2 border-b border-brand-border pb-1">2. Goals</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Unified threat visibility – Connect threat, attack, and defense data</strong>
                    <ul className="list-circle pl-5 mt-1">
                        <li>Single data model for holistic exposure analysis</li>
                        <li>Visualize threat exposure, attack surface, and defense coverage together</li>
                        <li>Aligns insights to MITRE ATT&amp;CK for threat-informed prioritization</li>
                    </ul>
                </li>
                <li><strong>Transparent service reporting – Show clients the value of your services</strong>
                    <ul className="list-circle pl-5 mt-1">
                        <li>Real-time dashboards for service impact and effectiveness</li>
                        <li>Custom metrics tailored to customer environments and goals</li>
                        <li>Integrates with MDR and cybersecurity service delivery platforms</li>
                    </ul>
                </li>
                <li><strong>Customizable analytics – Tailor views to teams and stakeholders</strong>
                     <ul className="list-circle pl-5 mt-1">
                        <li>Create role-specific dashboards for CISOs, analysts, and service managers</li>
                        <li>Build workflows and insights that fit business-specific use cases</li>
                        <li>Support self-service reporting for internal and client-facing needs</li>
                    </ul>
                </li>
                <li><strong>Client problems / pain points:</strong> Address struggles with demonstrating ROI, lack of unified reporting, siloed insights, need for on-demand access to service value, and reactive security approaches.</li>
                <li><strong>Strategic:</strong> Provide the Strategic CISO with metrics to align security with business objectives and justify investment.</li>
                <li><strong>Compliance:</strong> Ensure compliance with key frameworks like ISO 27001, NIST CSF 2, etc.</li>
                <li><strong>Operational:</strong> Centralize and provide traceability for data from security services.</li>
            </ul>
        </div>
         <div>
            <h3 className="text-lg font-semibold text-brand-secondary mb-2 border-b border-brand-border pb-1">3. Target Audience</h3>
             <ul className="list-disc pl-5 space-y-1">
                <li><strong>Strategic CISO:</strong> Senior Executive. Responsible for strategy, risk management, policy development, budget, and communicating the state of cybersecurity to the executive board.</li>
                <li><strong>Technical CISO:</strong> Responsible for the operation of security technologies and the evaluation/implementation of solutions.</li>
                <li><strong>Security Compliance and Governance Lead:</strong> Responsible for ensuring adherence to security policies, regulatory requirements, and risk management practices.</li>
            </ul>
        </div>
    </div>
);


const Header: React.FC<HeaderProps> = ({ currentUserRole, setCurrentUserRole, visibleNavItems, onNavItemVisibilityChange, onOpenAIAgent, onOpenChatbot }) => {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const helpRef = useRef<HTMLDivElement>(null);
  const docsRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (helpRef.current && !helpRef.current.contains(event.target as Node)) {
        setIsHelpOpen(false);
      }
      if (docsRef.current && !docsRef.current.contains(event.target as Node)) {
        setIsDocsOpen(false);
      }
       if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [helpRef, docsRef, settingsRef]);
  
  return (
    <header className="flex items-center justify-between p-4 bg-brand-surface border-b border-brand-border">
      <h1 className="text-xl font-bold text-brand-secondary">CyberSecurity Service Portal</h1>
      <div className="flex items-center space-x-6">
        <div className="relative">
          <div className="flex items-center">
              <UserIcon />
              <select
              value={currentUserRole}
              onChange={(e) => setCurrentUserRole(e.target.value as UserRole)}
              className="appearance-none bg-brand-surface border border-brand-border rounded-md py-2 pl-3 pr-8 text-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
              {Object.values(UserRole).map((role) => (
                  <option key={role} value={role}>
                  {role}
                  </option>
              ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <ChevronDownIcon />
              </div>
          </div>
        </div>

        <div className="relative" ref={settingsRef}>
            <button
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className="flex items-center text-brand-muted hover:text-brand-secondary focus:outline-none"
                aria-haspopup="true"
                aria-expanded={isSettingsOpen}
            >
                View Settings
                <CogIcon />
            </button>
            {isSettingsOpen && (
                 <div className="absolute right-0 mt-2 w-64 bg-brand-surface border border-brand-border rounded-lg shadow-xl z-20 p-4 text-brand-secondary">
                    <h4 className="font-bold text-brand-primary mb-3 text-base">Sidebar Menu Items</h4>
                    <div className="space-y-2">
                        {navItems.map(item => (
                            <label key={item.id} className="flex items-center space-x-3 text-sm cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded bg-brand-bg border-brand-border text-brand-primary focus:ring-brand-primary"
                                    checked={visibleNavItems[item.id] ?? true}
                                    onChange={(e) => onNavItemVisibilityChange(item.id, e.target.checked)}
                                />
                                <span className="text-brand-secondary">{item.label}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )}
        </div>
        
        <button
            onClick={onOpenChatbot}
            className="flex items-center text-brand-muted hover:text-brand-secondary focus:outline-none"
        >
            AI Chatbot
            <ChatbotIcon />
        </button>
        
        <button
            onClick={onOpenAIAgent}
            className="flex items-center text-brand-muted hover:text-brand-secondary focus:outline-none"
        >
            AI Financial Agent
            <AiIcon />
        </button>

        <div className="relative" ref={docsRef}>
            <button
                onClick={() => setIsDocsOpen(!isDocsOpen)}
                className="flex items-center text-brand-muted hover:text-brand-secondary focus:outline-none"
                aria-haspopup="true"
                aria-expanded={isDocsOpen}
            >
                Documentation
                <BookOpenIcon />
            </button>
            {isDocsOpen && (
                 <div className="absolute right-0 mt-2 w-[80vw] max-w-4xl h-[80vh] bg-brand-surface border border-brand-border rounded-lg shadow-xl z-20 p-6 text-brand-secondary overflow-y-auto">
                    <h2 className="text-2xl font-bold text-brand-primary mb-4">Product Vision: CyberSecurity Service Portal</h2>
                    <DocsContent />
                </div>
            )}
        </div>
        
        <div className="relative" ref={helpRef}>
            <button
                onClick={() => setIsHelpOpen(!isHelpOpen)}
                className="flex items-center text-brand-muted hover:text-brand-secondary focus:outline-none"
                aria-haspopup="true"
                aria-expanded={isHelpOpen}
            >
                Help
                <QuestionMarkIcon />
            </button>
            {isHelpOpen && (
                <div className="absolute right-0 mt-2 w-96 bg-brand-surface border border-brand-border rounded-lg shadow-xl z-20 p-4 text-brand-secondary">
                    <h4 className="font-bold text-brand-primary mb-2 text-base">Data Sources</h4>
                    <p className="text-sm text-brand-muted mb-4">This demo uses synthetic data. In a real deployment, the sources would be:</p>
                    <div className="space-y-3 text-sm">
                        <div>
                            <h5 className="font-semibold text-brand-secondary">Company Profile</h5>
                            <ul className="list-disc list-inside pl-2 mt-1 space-y-1 text-xs text-brand-muted">
                                <li>Information supplied by the client during the pre-sale phase and initial workshops</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold text-brand-secondary">Dashboard</h5>
                            <ul className="list-disc list-inside pl-2 mt-1 space-y-1 text-xs text-brand-muted">
                                <li>KPI Proposal for each of the roles to be tailored/customized with the client</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold text-brand-secondary">ISMS Maturity</h5>
                            <ul className="list-disc list-inside pl-2 mt-1 space-y-1 text-xs text-brand-muted">
                                <li><strong>Use case management outcomes</strong></li>
                                <li><strong>Google SecOps</strong> API</li>
                                <li>The data supplied by the <strong>GRC</strong> team for maintaining the security regulatory framework, <strong>GAP analysis</strong>, and <strong>third-party security risk management</strong></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold text-brand-secondary">Threat Intelligence</h5>
                            <ul className="list-disc list-inside pl-2 mt-1 space-y-1 text-xs text-brand-muted">
                                <li>Threat intelligence service outcomes</li>
                                <li>Threat Hunting services outcomes</li>
                                <li>Use case management outcomes</li>
                                <li><strong>Exposure management</strong> platform API</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold text-brand-secondary">Vulnerability Management</h5>
                            <ul className="list-disc list-inside pl-2 mt-1 space-y-1 text-xs text-brand-muted">
                                <li>VAPT services outcomes. Technical reports from <strong>Pentesting</strong> and technical security audits</li>
                                <li>VM/Patch management services outcomes</li>
                                <li><strong>Qualys</strong> as the VM (Vulnerability Management) platform</li>
                                <li><strong>Exposure management</strong> platform API</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold text-brand-secondary">Monitoring and response</h5>
                            <ul className="list-disc list-inside pl-2 mt-1 space-y-1 text-xs text-brand-muted">
                                <li>MDR Service Google SecOps outcomes</li>
                                <li>Use case management outcomes</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold text-brand-secondary">Attack Surface Management (ASM/EASM)</h5>
                            <ul className="list-disc list-inside pl-2 mt-1 space-y-1 text-xs text-brand-muted">
                                <li>Cycognito as EASM</li>
                                <li>Exposure management platform API</li>
                                <li>Vulnerability Management services</li>
                                <li>VAPT - Pentesting services</li>
                                <li>Cloud Security Posture</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold text-brand-secondary">Defense Surface Management</h5>
                            <ul className="list-disc list-inside pl-2 mt-1 space-y-1 text-xs text-brand-muted">
                                <li>Use case management outcomes</li>
                                <li>Exposure management platform API</li>
                                <li>MDR Service Google SecOps outcomes</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;
