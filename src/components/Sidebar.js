import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Sun, 
  AlertTriangle, 
  Target, 
  Layers, 
  GitBranch, 
  Settings, 
  Cpu, 
  HardDrive,
  BarChart3,
  GitCompare,
  Calculator,
  FileText,
  CheckCircle,
  Home
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const navSections = [
    {
      title: "Overview",
      items: [
        { path: "/", icon: Home, label: "Project Overview" }
      ]
    },
    {
      title: "Problem & Context",
      items: [
        { path: "/problem", icon: AlertTriangle, label: "Problem Statement" },
        { path: "/objectives", icon: Target, label: "Objectives" }
      ]
    },
    {
      title: "System Design",
      items: [
        { path: "/system-overview", icon: Layers, label: "System Overview" },
        { path: "/architecture", icon: GitBranch, label: "Architecture" },
        { path: "/methodology", icon: Settings, label: "Methodology" },
        { path: "/algorithm", icon: Cpu, label: "Algorithm" },
        { path: "/hardware", icon: HardDrive, label: "Hardware" }
      ]
    },
    {
      title: "Results & Analysis",
      items: [
        { path: "/results", icon: BarChart3, label: "Results" },
        { path: "/comparison", icon: GitCompare, label: "Comparison" },
        { path: "/statistics", icon: Calculator, label: "Statistics" }
      ]
    },
    {
      title: "Documentation",
      items: [
        { path: "/ieee-mapping", icon: FileText, label: "IEEE Mapping" },
        { path: "/conclusion", icon: CheckCircle, label: "Conclusion" }
      ]
    }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <Sun />
          <h1>Solar MPPT</h1>
        </div>
        <p className="sidebar-subtitle">IEEE Academic Dashboard</p>
      </div>
      
      <nav className="sidebar-nav">
        {navSections.map((section, sectionIndex) => (
          <div className="nav-section" key={sectionIndex}>
            <div className="nav-section-title">{section.title}</div>
            {section.items.map((item, itemIndex) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <NavLink 
                  key={itemIndex}
                  to={item.path} 
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  <Icon />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>
      
      <div style={{ 
        padding: '1rem 1.5rem', 
        borderTop: '1px solid rgba(255,255,255,0.1)',
        marginTop: 'auto'
      }}>
        <div className="ieee-tag" style={{ 
          background: 'rgba(245, 158, 11, 0.2)', 
          color: '#f59e0b',
          fontSize: '0.7rem',
          justifyContent: 'center',
          width: '100%'
        }}>
          Final Year Project 2025
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
