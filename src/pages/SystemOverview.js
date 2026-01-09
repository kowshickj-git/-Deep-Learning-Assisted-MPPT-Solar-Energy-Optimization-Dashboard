import React from 'react';
import { Layers, Sun, Gauge, Cpu, Zap, Activity, ArrowRight, CheckCircle } from 'lucide-react';
import Card from '../components/Card';

const SystemOverview = () => {
  const systemBlocks = [
    { 
      icon: Sun, 
      title: "Solar PV Input", 
      desc: "DC Power Generation", 
      color: "#f59e0b",
      details: "Variable voltage under changing irradiance"
    },
    { 
      icon: Gauge, 
      title: "Sensing Layer", 
      desc: "V & I Measurement", 
      color: "#8b5cf6",
      details: "Real-time electrical parameter acquisition"
    },
    { 
      icon: Cpu, 
      title: "DL-MPPT Controller", 
      desc: "Intelligent Tracking", 
      color: "#4a90d9",
      details: "Neural network-based MPP prediction"
    },
    { 
      icon: Zap, 
      title: "Boost Converter", 
      desc: "DC Voltage Step-Up", 
      color: "#06b6d4",
      details: "Regulated DC link for inverter"
    },
    { 
      icon: Activity, 
      title: "Hybrid MLI", 
      desc: "DC to AC Conversion", 
      color: "#10b981",
      details: "7-level low-THD output"
    }
  ];

  return (
    <div>
      {/* System Overview Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <Layers size={20} />
          System Overview
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          The proposed system integrates deep learning-assisted MPPT with a hybrid multilevel inverter 
          to optimize solar energy conversion. Below is a high-level view of the complete energy flow.
        </p>
      </div>

      {/* Main System Flow */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <Card title="Energy Flow Architecture">
          <div style={{ 
            display: 'flex', 
            alignItems: 'stretch', 
            justifyContent: 'space-between',
            gap: '0.5rem',
            padding: '1rem',
            overflowX: 'auto'
          }}>
            {systemBlocks.map((block, index) => (
              <React.Fragment key={index}>
                <div style={{ 
                  flex: '1',
                  minWidth: '140px',
                  padding: '1.5rem 1rem',
                  background: `${block.color}08`,
                  borderRadius: '12px',
                  border: `2px solid ${block.color}30`,
                  textAlign: 'center',
                  transition: 'all 0.2s ease'
                }}>
                  <div style={{ 
                    width: '56px', 
                    height: '56px', 
                    margin: '0 auto 1rem',
                    borderRadius: '50%',
                    background: `${block.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <block.icon size={28} style={{ color: block.color }} />
                  </div>
                  <h4 style={{ 
                    fontSize: '0.9375rem', 
                    fontWeight: 600, 
                    marginBottom: '0.25rem',
                    color: 'var(--text-primary)'
                  }}>
                    {block.title}
                  </h4>
                  <p style={{ 
                    fontSize: '0.75rem', 
                    color: block.color,
                    fontWeight: 500,
                    marginBottom: '0.5rem'
                  }}>
                    {block.desc}
                  </p>
                  <p style={{ 
                    fontSize: '0.7rem', 
                    color: 'var(--text-muted)',
                    margin: 0
                  }}>
                    {block.details}
                  </p>
                </div>
                {index < systemBlocks.length - 1 && (
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    color: 'var(--text-muted)'
                  }}>
                    <ArrowRight size={24} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </Card>
      </section>

      {/* Input-Process-Output */}
      <section className="section">
        <div className="grid grid-3">
          <Card title="INPUT" icon={Sun}>
            <div style={{ 
              background: 'rgba(245, 158, 11, 0.1)', 
              padding: '1.25rem', 
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <h4 style={{ color: '#f59e0b', marginBottom: '0.5rem' }}>Solar PV Module</h4>
              <ul style={{ 
                listStyle: 'none', 
                fontSize: '0.875rem', 
                color: 'var(--text-secondary)',
                margin: 0
              }}>
                <li>• 12V-18V DC Input</li>
                <li>• 20W Panel (prototype)</li>
                <li>• Variable irradiance: 400-1000 W/m²</li>
              </ul>
            </div>
          </Card>

          <Card title="PROCESS" icon={Cpu}>
            <div style={{ 
              background: 'rgba(74, 144, 217, 0.1)', 
              padding: '1.25rem', 
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <h4 style={{ color: '#4a90d9', marginBottom: '0.5rem' }}>Control System</h4>
              <ul style={{ 
                listStyle: 'none', 
                fontSize: '0.875rem', 
                color: 'var(--text-secondary)',
                margin: 0
              }}>
                <li>• DL-MPPT Algorithm</li>
                <li>• Boost Converter Control</li>
                <li>• PWM Generation</li>
                <li>• Closed-loop Feedback</li>
              </ul>
            </div>
          </Card>

          <Card title="OUTPUT" icon={Zap}>
            <div style={{ 
              background: 'rgba(16, 185, 129, 0.1)', 
              padding: '1.25rem', 
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <h4 style={{ color: '#10b981', marginBottom: '0.5rem' }}>AC Power</h4>
              <ul style={{ 
                listStyle: 'none', 
                fontSize: '0.875rem', 
                color: 'var(--text-secondary)',
                margin: 0
              }}>
                <li>• 220V AC Output</li>
                <li>• 50Hz Frequency</li>
                <li>• THD &lt; 3%</li>
                <li>• Near-sinusoidal waveform</li>
              </ul>
            </div>
          </Card>
        </div>
      </section>

      {/* Key Features */}
      <section className="section">
        <Card title="System Features" icon={CheckCircle}>
          <div className="grid grid-2">
            {[
              { title: "Predictive MPPT", desc: "Neural network predicts optimal operating point" },
              { title: "Closed-Loop Control", desc: "Real-time feedback ensures system stability" },
              { title: "Multilevel Conversion", desc: "7-level inverter for low harmonic distortion" },
              { title: "Adaptive Operation", desc: "Responds to changing environmental conditions" }
            ].map((feature, index) => (
              <div 
                key={index}
                style={{ 
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '8px'
                }}
              >
                <CheckCircle size={20} style={{ color: 'var(--secondary-green)', flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontSize: '0.9375rem', marginBottom: '0.25rem' }}>{feature.title}</h4>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: 0 }}>
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: System Overview & Proposed Method
        </span>
      </div>
    </div>
  );
};

export default SystemOverview;
