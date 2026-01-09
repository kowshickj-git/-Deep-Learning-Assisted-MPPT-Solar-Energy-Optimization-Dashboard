import React from 'react';
import { ArrowRight } from 'lucide-react';

const ArchitectureBlock = ({ icon: Icon, title, description, color = '#4a90d9' }) => {
  return (
    <div className="arch-block">
      <div 
        className="arch-block-icon" 
        style={{ background: `${color}15`, color: color }}
      >
        <Icon size={28} />
      </div>
      <h4 className="arch-block-title">{title}</h4>
      <p className="arch-block-desc">{description}</p>
    </div>
  );
};

const FlowArrow = () => (
  <div className="flow-arrow">
    <ArrowRight size={32} />
  </div>
);

export { ArchitectureBlock, FlowArrow };
