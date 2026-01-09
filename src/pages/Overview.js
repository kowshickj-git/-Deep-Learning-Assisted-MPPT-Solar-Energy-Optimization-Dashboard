import React from 'react';
import { 
  Zap, 
  Clock, 
  Activity, 
  TrendingUp, 
  Sun, 
  Cpu, 
  GitBranch,
  CheckCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import KPICard from '../components/KPICard';
import Card from '../components/Card';
import { projectData } from '../data/projectData';

const Overview = () => {
  const { abstract, results } = projectData;
  
  return (
    <div>
      {/* Hero Section */}
      <div className="highlight-box" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
          <div style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '12px', 
            background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Sun size={32} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--primary-dark)' }}>
              {projectData.shortTitle}
            </h1>
            <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              {abstract.summary}
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge badge-blue">{projectData.domain}</span>
              <span className="badge badge-green">Hardware Validated</span>
              <span className="badge badge-purple">IEEE Standard</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Key Performance Indicators</h2>
          <p className="section-subtitle">Primary metrics demonstrating system performance improvements</p>
        </div>
        <div className="grid grid-4">
          <KPICard 
            icon={Clock}
            label="MPPT Tracking Time"
            value="~35"
            unit="ms"
            change="50% faster than conventional"
            changeType="positive"
            color="blue"
          />
          <KPICard 
            icon={Zap}
            label="Overall Efficiency"
            value="98.6"
            unit="%"
            change="10% improvement"
            changeType="positive"
            color="green"
          />
          <KPICard 
            icon={Activity}
            label="THD"
            value="<3"
            unit="%"
            change="40% reduction"
            changeType="positive"
            color="gold"
          />
          <KPICard 
            icon={TrendingUp}
            label="Power Improvement"
            value="15-20"
            unit="%"
            change="Additional extraction"
            changeType="positive"
            color="purple"
          />
        </div>
      </section>

      {/* Charts Section */}
      <section className="section">
        <div className="grid grid-2">
          <Card title="Power Output Over Time" icon={TrendingUp}>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={results.voltageCurrentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="time" label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }} />
                  <YAxis label={{ value: 'Power (W)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="power" 
                    stroke="#4a90d9" 
                    strokeWidth={2}
                    dot={{ fill: '#4a90d9', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
          
          <Card title="Efficiency vs Irradiance" icon={Activity}>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={results.efficiencyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="irradiance" label={{ value: 'Irradiance (W/m²)', position: 'insideBottom', offset: -5 }} />
                  <YAxis domain={[85, 100]} label={{ value: 'Efficiency (%)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="efficiency" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    dot={{ fill: '#10b981', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </section>

      {/* Key Features */}
      <section className="section">
        <div className="grid grid-2">
          <Card title="Key Innovations" icon={Cpu}>
            <ul className="feature-list">
              {abstract.keyPoints.map((point, index) => (
                <li key={index}>
                  <div className="feature-list-icon">
                    <CheckCircle size={14} />
                  </div>
                  <span style={{ color: 'var(--text-secondary)' }}>{point}</span>
                </li>
              ))}
            </ul>
          </Card>
          
          <Card title="System Architecture Summary" icon={GitBranch}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(3, 1fr)', 
                gap: '0.75rem',
                textAlign: 'center'
              }}>
                <div style={{ 
                  padding: '1rem', 
                  background: 'rgba(245, 158, 11, 0.1)', 
                  borderRadius: '8px' 
                }}>
                  <Sun size={24} style={{ color: '#f59e0b', marginBottom: '0.5rem' }} />
                  <div style={{ fontSize: '0.75rem', fontWeight: 500 }}>PV Input</div>
                </div>
                <div style={{ 
                  padding: '1rem', 
                  background: 'rgba(74, 144, 217, 0.1)', 
                  borderRadius: '8px' 
                }}>
                  <Cpu size={24} style={{ color: '#4a90d9', marginBottom: '0.5rem' }} />
                  <div style={{ fontSize: '0.75rem', fontWeight: 500 }}>DL-MPPT</div>
                </div>
                <div style={{ 
                  padding: '1rem', 
                  background: 'rgba(16, 185, 129, 0.1)', 
                  borderRadius: '8px' 
                }}>
                  <Zap size={24} style={{ color: '#10b981', marginBottom: '0.5rem' }} />
                  <div style={{ fontSize: '0.75rem', fontWeight: 500 }}>AC Output</div>
                </div>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                Closed-loop control with real-time optimization
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Paper: {projectData.title.substring(0, 60)}...
        </span>
      </div>
    </div>
  );
};

export default Overview;
