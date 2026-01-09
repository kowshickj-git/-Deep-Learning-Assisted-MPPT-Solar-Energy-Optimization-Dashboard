import React from 'react';

const KPICard = ({ icon: Icon, label, value, unit, change, changeType, color = 'blue' }) => {
  return (
    <div className="kpi-card">
      <div className={`kpi-icon ${color}`}>
        <Icon size={24} />
      </div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">
        {value}
        {unit && <span style={{ fontSize: '1rem', fontWeight: 500, marginLeft: '0.25rem' }}>{unit}</span>}
      </div>
      {change && (
        <div className={`kpi-change ${changeType}`}>
          {changeType === 'positive' ? '↑' : '↓'} {change}
        </div>
      )}
    </div>
  );
};

export default KPICard;
