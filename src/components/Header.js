import React from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  
  const pageTitles = {
    '/': 'Project Overview',
    '/problem': 'Problem Statement & Motivation',
    '/objectives': 'Objectives & Contributions',
    '/system-overview': 'System Overview',
    '/architecture': 'System Architecture',
    '/methodology': 'Working Methodology',
    '/algorithm': 'Algorithm & Control Logic',
    '/hardware': 'Hardware Description',
    '/results': 'Results & Performance',
    '/comparison': 'Comparative Analysis',
    '/statistics': 'Statistical Analysis',
    '/ieee-mapping': 'IEEE Section Mapping',
    '/conclusion': 'Conclusion & Future Work'
  };
  
  const currentPage = pageTitles[location.pathname] || 'Dashboard';
  
  return (
    <header className="header">
      <div>
        <h2 className="header-title">{currentPage}</h2>
        <div className="header-breadcrumb">
          <span>Dashboard</span>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--primary-medium)' }}>{currentPage}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="badge badge-green">Hardware Validated</span>
        <span className="badge badge-blue">IEEE Compliant</span>
      </div>
    </header>
  );
};

export default Header;
