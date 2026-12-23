import React, { useState } from 'react';

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabbedContentProps {
  tabs: Tab[];
}

const TabbedContent: React.FC<TabbedContentProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div className="border-b border-brand-border mb-6">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs" role="tablist">
          {tabs.map((tab, index) => (
            <button
              key={tab.label}
              id={`tab-${tab.label.replace(/\s+/g, '-')}`}
              role="tab"
              aria-selected={activeTab === index}
              aria-controls={`tabpanel-${tab.label.replace(/\s+/g, '-')}`}
              onClick={() => setActiveTab(index)}
              className={`${
                activeTab === index
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-brand-muted hover:text-brand-secondary hover:border-brand-muted'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors focus:outline-none`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      {tabs[activeTab] && (
        <div
            id={`tabpanel-${tabs[activeTab].label.replace(/\s+/g, '-')}`}
            role="tabpanel"
            aria-labelledby={`tab-${tabs[activeTab].label.replace(/\s+/g, '-')}`}
        >
            {tabs[activeTab].content}
        </div>
      )}
    </div>
  );
};

export default TabbedContent;