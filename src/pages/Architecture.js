import React from 'react';
import { GitBranch, Sun, Gauge, Cpu, Zap, Activity, Radio, RefreshCw } from 'lucide-react';
import Card from '../components/Card';
import { projectData } from '../data/projectData';

const Architecture = () => {
  const { architecture } = projectData;
  
  const blockIcons = {
    'input': Sun,
    'monitoring': Gauge,
    'intelligence': Cpu,
    'conditioning': Zap,
    'conversion': Activity,
    'output': Radio
  };
  
  const blockColors = {
    'input': '#f59e0b',
    'monitoring': '#8b5cf6',
    'intelligence': '#4a90d9',
    'conditioning': '#06b6d4',
    'conversion': '#10b981',
    'output': '#ec4899'
  };

  return (
    <div>
      {/* Architecture Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <GitBranch size={20} />
          System Architecture
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          {architecture.description}
        </p>
      </div>

      {/* Architecture Diagram */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <Card title="Block Diagram">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            padding: '1rem'
          }}>
            {architecture.blocks.map((block) => {
              const Icon = blockIcons[block.type];
              const color = blockColors[block.type];
              return (
                <div 
                  key={block.id}
                  style={{ 
                    padding: '1.5rem',
                    background: 'var(--bg-secondary)',
                    border: `2px solid ${color}40`,
                    borderRadius: '12px',
                    textAlign: 'center',
                    position: 'relative'
                  }}
                >
                  <div style={{ 
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: color,
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '12px',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}>
                    {block.type}
                  </div>
                  <div style={{ 
                    width: '64px', 
                    height: '64px', 
                    margin: '0.5rem auto 1rem',
                    borderRadius: '50%',
                    background: `${color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={32} style={{ color }} />
                  </div>
                  <h4 style={{ 
                    fontSize: '1rem', 
                    fontWeight: 600, 
                    marginBottom: '0.5rem',
                    color: 'var(--text-primary)'
                  }}>
                    {block.name}
                  </h4>
                  <p style={{ 
                    fontSize: '0.8125rem', 
                    color: 'var(--text-muted)',
                    marginBottom: '0.75rem'
                  }}>
                    {block.description}
                  </p>
                  <div style={{ 
                    fontSize: '0.75rem',
                    padding: '0.5rem',
                    background: 'var(--bg-tertiary)',
                    borderRadius: '6px',
                    color: 'var(--text-secondary)',
                    fontFamily: 'JetBrains Mono, monospace'
                  }}>
                    {block.specs}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* Feedback Loops */}
      <section className="section">
        <Card title="Closed-Loop Feedback Structure" icon={RefreshCw}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {architecture.feedbackLoops.map((loop, index) => (
              <div 
                key={index}
                style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem 1.25rem',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '8px',
                  borderLeft: '4px solid var(--primary-light)'
                }}
              >
                <div style={{ 
                  width: '32px', 
                  height: '32px', 
                  borderRadius: '50%',
                  background: 'var(--primary-light)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  flexShrink: 0
                }}>
                  {index + 1}
                </div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                  {loop}
                </span>
              </div>
            ))}
          </div>
          <div style={{ 
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ color: 'var(--secondary-green)', margin: 0, fontWeight: 500 }}>
              ✓ Continuous real-time feedback enables adaptive system optimization
            </p>
          </div>
        </Card>
      </section>

      {/* Design Principles */}
      <section className="section">
        <h3 className="section-title">Design Principles</h3>
        <div className="grid grid-3">
          {[
            { 
              title: "Energy Maximization", 
              desc: "Intelligent MPPT ensures maximum power extraction at all operating points",
              color: "#f59e0b"
            },
            { 
              title: "Voltage Regulation", 
              desc: "Boost converter maintains stable DC link independent of PV variations",
              color: "#4a90d9"
            },
            { 
              title: "Power Quality", 
              desc: "Multilevel inverter guarantees low THD and near-sinusoidal output",
              color: "#10b981"
            }
          ].map((principle, index) => (
            <Card key={index}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  margin: '0 auto 1rem',
                  borderRadius: '12px',
                  background: `${principle.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem'
                }}>
                  {index === 0 ? '⚡' : index === 1 ? '🔋' : '✨'}
                </div>
                <h4 style={{ marginBottom: '0.5rem', color: principle.color }}>
                  {principle.title}
                </h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>
                  {principle.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: System Architecture
        </span>
      </div>
    </div>
  );
};

export default Architecture;
