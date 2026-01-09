import React from 'react';
import { HardDrive, Sun, Gauge, Cpu, Zap, Settings } from 'lucide-react';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import { projectData } from '../data/projectData';

const Hardware = () => {
  const { hardware } = projectData;

  const componentIcons = {
    'Solar PV Panel': Sun,
    'Microcontroller': Cpu,
    'Boost Converter': Zap,
    'MOSFET Switches': Settings,
    default: Gauge
  };

  const tableHeaders = ['Component', 'Rating/Specification', 'Type', 'Purpose'];
  const tableData = hardware.components.map(comp => [
    comp.name,
    comp.rating,
    comp.type,
    comp.purpose
  ]);

  return (
    <div>
      {/* Hardware Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <HardDrive size={20} />
          Hardware Description
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          Complete hardware specification of the prototype system including all components,
          ratings, and their specific roles in the energy conversion process.
        </p>
      </div>

      {/* Specifications Overview */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <h3 className="section-title">System Specifications</h3>
        <div className="grid grid-4">
          {[
            { label: 'Input Voltage', value: hardware.specifications.inputVoltage, icon: '⚡' },
            { label: 'Output Voltage', value: hardware.specifications.outputVoltage, icon: '🔌' },
            { label: 'Frequency', value: hardware.specifications.outputFrequency, icon: '〰️' },
            { label: 'Max Current', value: hardware.specifications.maxCurrent, icon: '💪' }
          ].map((spec, index) => (
            <Card key={index}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{spec.icon}</div>
                <div style={{ 
                  fontSize: '0.75rem', 
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  marginBottom: '0.25rem'
                }}>
                  {spec.label}
                </div>
                <div style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: 700, 
                  color: 'var(--primary-dark)' 
                }}>
                  {spec.value}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Component Cards */}
      <section className="section">
        <h3 className="section-title">Key Components</h3>
        <div className="grid grid-3">
          {hardware.components.slice(0, 6).map((comp, index) => {
            const Icon = componentIcons[comp.name] || componentIcons.default;
            const colors = ['#f59e0b', '#8b5cf6', '#4a90d9', '#06b6d4', '#10b981', '#ec4899'];
            return (
              <Card key={index}>
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.75rem',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ 
                      width: '44px', 
                      height: '44px', 
                      borderRadius: '10px',
                      background: `${colors[index]}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={22} style={{ color: colors[index] }} />
                    </div>
                    <h4 style={{ margin: 0, fontSize: '1rem' }}>{comp.name}</h4>
                  </div>
                  <div style={{ 
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    <div style={{ 
                      padding: '0.5rem 0.75rem',
                      background: 'var(--bg-tertiary)',
                      borderRadius: '6px',
                      fontSize: '0.8125rem'
                    }}>
                      <span style={{ color: 'var(--text-muted)' }}>Rating: </span>
                      <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{comp.rating}</span>
                    </div>
                    <div style={{ 
                      padding: '0.5rem 0.75rem',
                      background: 'var(--bg-tertiary)',
                      borderRadius: '6px',
                      fontSize: '0.8125rem'
                    }}>
                      <span style={{ color: 'var(--text-muted)' }}>Type: </span>
                      <span style={{ color: 'var(--text-primary)' }}>{comp.type}</span>
                    </div>
                  </div>
                  <div style={{ 
                    marginTop: '1rem',
                    padding: '0.75rem',
                    background: `${colors[index]}10`,
                    borderRadius: '6px',
                    fontSize: '0.8125rem',
                    color: colors[index]
                  }}>
                    {comp.purpose}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Full Component Table */}
      <section className="section">
        <Card title="Complete Component List" icon={HardDrive}>
          <DataTable 
            headers={tableHeaders}
            data={tableData}
            highlightColumn={3}
          />
        </Card>
      </section>

      {/* Efficiency Badge */}
      <section className="section">
        <Card>
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(74, 144, 217, 0.1) 100%)',
            borderRadius: '12px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '3rem', 
                fontWeight: 700, 
                color: 'var(--secondary-green)' 
              }}>
                {hardware.specifications.efficiency}
              </div>
              <div style={{ 
                fontSize: '0.875rem', 
                color: 'var(--text-muted)',
                textTransform: 'uppercase'
              }}>
                Peak Efficiency
              </div>
            </div>
            <div style={{ 
              height: '80px', 
              width: '1px', 
              background: 'var(--border-light)' 
            }} />
            <div style={{ maxWidth: '400px' }}>
              <p style={{ 
                fontSize: '0.9375rem', 
                color: 'var(--text-secondary)',
                margin: 0
              }}>
                The hardware prototype achieves industry-leading efficiency through 
                optimized component selection and integrated control design.
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: Hardware Description
        </span>
      </div>
    </div>
  );
};

export default Hardware;
