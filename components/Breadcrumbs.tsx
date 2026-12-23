
import React from 'react';

interface BreadcrumbsProps {
  path: string[];
  setActivePage?: (page: string) => void;
  pageIdMap?: { [key: string]: string };
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ path, setActivePage, pageIdMap }) => {
  return (
    <nav className="mb-6 text-sm text-brand-muted">
      {path.map((item, index) => {
        const isLast = index === path.length - 1;
        const pageId = pageIdMap?.[item];

        return (
          <span key={index}>
            {index > 0 && <span className="mx-2">/</span>}
            {isLast || !setActivePage || !pageId ? (
              <span className={isLast ? 'text-brand-secondary' : ''}>{item}</span>
            ) : (
              <button
                onClick={() => setActivePage(pageId)}
                className="hover:text-brand-primary hover:underline focus:outline-none focus:ring-2 focus:ring-brand-primary rounded"
              >
                {item}
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;