import React, { useState } from 'react';
import { Cpu, Zap, Activity, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import Card from '../components/Card';
import { projectData } from '../data/projectData';

const Algorithm = () => {
  const { algorithm } = projectData;
  const [activeTab, setActiveTab] = useState('mppt');

  return (
    <div>
      {/* Algorithm Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <Cpu size={20} />
          Algorithm & Control Logic
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          The system employs three integrated control algorithms working in coordination:
          DL-assisted MPPT, boost converter control, and multilevel inverter modulation.
        </p>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginTop: '2rem' }}>
        <button 
          className={`tab ${activeTab === 'mppt' ? 'active' : ''}`}
          onClick={() => setActiveTab('mppt')}
        >
          DL-MPPT Algorithm
        </button>
        <button 
          className={`tab ${activeTab === 'boost' ? 'active' : ''}`}
          onClick={() => setActiveTab('boost')}
        >
          Boost Converter
        </button>
        <button 
          className={`tab ${activeTab === 'inverter' ? 'active' : ''}`}
          onClick={() => setActiveTab('inverter')}
        >
          Hybrid MLI
        </button>
      </div>

      {/* MPPT Tab Content */}
      {activeTab === 'mppt' && (
        <div>
          {/* Traditional Issues */}
          <section className="section">
            <Card title="Traditional MPPT Limitations" icon={XCircle}>
              <div className="grid grid-3">
                {algorithm.mppt.traditionalIssues.map((issue, index) => (
                  <div 
                    key={index}
                    style={{ 
                      padding: '1rem',
                      background: 'rgba(239, 68, 68, 0.05)',
                      borderRadius: '8px',
                      borderLeft: '3px solid #ef4444'
                    }}
                  >
                    <XCircle size={18} style={{ color: '#ef4444', marginBottom: '0.5rem' }} />
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
                      {issue}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </section>

          {/* Proposed Solution */}
          <section className="section">
            <Card title="Proposed DL-MPPT Solution" icon={CheckCircle}>
              <div className="grid grid-2">
                <div>
                  <h4 style={{ marginBottom: '1rem', color: 'var(--primary-dark)' }}>
                    {algorithm.mppt.proposedSolution.approach}
                  </h4>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h5 style={{ 
                      fontSize: '0.875rem', 
                      color: 'var(--text-muted)', 
                      marginBottom: '0.75rem',
                      textTransform: 'uppercase'
                    }}>
                      Input Features
                    </h5>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {algorithm.mppt.proposedSolution.inputFeatures.map((feature, index) => (
                        <span 
                          key={index}
                          style={{ 
                            padding: '0.375rem 0.75rem',
                            background: 'rgba(74, 144, 217, 0.1)',
                            borderRadius: '20px',
                            fontSize: '0.8125rem',
                            color: 'var(--primary-medium)'
                          }}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ 
                    padding: '1rem',
                    background: 'var(--bg-tertiary)',
                    borderRadius: '8px'
                  }}>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      <strong>Network:</strong> {algorithm.mppt.proposedSolution.networkStructure}
                    </p>
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      <strong>Output:</strong> {algorithm.mppt.proposedSolution.output}
                    </p>
                  </div>
                </div>

                <div>
                  <h5 style={{ 
                    fontSize: '0.875rem', 
                    color: 'var(--text-muted)', 
                    marginBottom: '0.75rem',
                    textTransform: 'uppercase'
                  }}>
                    Advantages
                  </h5>
                  {algorithm.mppt.proposedSolution.advantages.map((adv, index) => (
                    <div 
                      key={index}
                      style={{ 
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.75rem',
                        background: 'rgba(16, 185, 129, 0.05)',
                        borderRadius: '6px',
                        marginBottom: '0.5rem'
                      }}
                    >
                      <CheckCircle size={16} style={{ color: 'var(--secondary-green)', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{adv}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </section>

          {/* Flow Steps */}
          <section className="section">
            <Card title="MPPT Algorithm Flow">
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem',
                padding: '1rem'
              }}>
                {algorithm.mppt.flowSteps.map((step, index) => (
                  <React.Fragment key={index}>
                    <div style={{ 
                      padding: '0.75rem 1rem',
                      background: index === 5 ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-tertiary)',
                      borderRadius: '8px',
                      fontSize: '0.8125rem',
                      color: index === 5 ? 'var(--secondary-green)' : 'var(--text-secondary)',
                      fontWeight: 500,
                      textAlign: 'center',
                      minWidth: '120px'
                    }}>
                      {step}
                    </div>
                    {index < algorithm.mppt.flowSteps.length - 1 && (
                      <ArrowRight size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </Card>
          </section>
        </div>
      )}

      {/* Boost Converter Tab */}
      {activeTab === 'boost' && (
        <section className="section">
          <Card title="DC-DC Boost Converter Control" icon={Zap}>
            <div className="grid grid-2">
              <div>
                <h4 style={{ marginBottom: '1rem', color: 'var(--primary-dark)' }}>
                  {algorithm.boostConverter.name}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    { label: 'Operation Mode', value: algorithm.boostConverter.operation },
                    { label: 'Control Method', value: algorithm.boostConverter.controlMethod },
                    { label: 'Input Range', value: algorithm.boostConverter.inputRange },
                    { label: 'Output Target', value: algorithm.boostConverter.outputTarget },
                    { label: 'Efficiency', value: algorithm.boostConverter.efficiency }
                  ].map((item, index) => (
                    <div 
                      key={index}
                      style={{ 
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '0.75rem 1rem',
                        background: 'var(--bg-tertiary)',
                        borderRadius: '6px'
                      }}
                    >
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                        {item.label}
                      </span>
                      <span style={{ 
                        color: 'var(--primary-medium)', 
                        fontSize: '0.875rem',
                        fontWeight: 500
                      }}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(6, 182, 212, 0.1)',
                borderRadius: '12px',
                padding: '2rem'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <Zap size={64} style={{ color: '#06b6d4', marginBottom: '1rem' }} />
                  <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Duty cycle controlled by MPPT output<br/>
                    for optimal power transfer
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>
      )}

      {/* Inverter Tab */}
      {activeTab === 'inverter' && (
        <section className="section">
          <Card title="Hybrid Multilevel Inverter" icon={Activity}>
            <div className="grid grid-2">
              <div>
                <h4 style={{ marginBottom: '1rem', color: 'var(--primary-dark)' }}>
                  {algorithm.inverter.name}
                </h4>
                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ 
                    padding: '1rem',
                    background: 'var(--bg-tertiary)',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      <strong>Topology:</strong> {algorithm.inverter.topology}
                    </p>
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      <strong>Modulation:</strong> {algorithm.inverter.modulation}
                    </p>
                  </div>
                </div>

                <h5 style={{ 
                  fontSize: '0.875rem', 
                  color: 'var(--text-muted)', 
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase'
                }}>
                  Key Features
                </h5>
                {algorithm.inverter.features.map((feature, index) => (
                  <div 
                    key={index}
                    style={{ 
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem',
                      background: 'rgba(16, 185, 129, 0.05)',
                      borderRadius: '6px',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <CheckCircle size={16} style={{ color: 'var(--secondary-green)', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{feature}</span>
                  </div>
                ))}
              </div>
              <div style={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '12px',
                padding: '2rem'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <Activity size={64} style={{ color: '#10b981', marginBottom: '1rem' }} />
                  <p style={{ 
                    fontSize: '0.9375rem', 
                    color: 'var(--secondary-green)', 
                    margin: 0,
                    fontWeight: 500
                  }}>
                    {algorithm.inverter.harmonicReduction}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>
      )}

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: Algorithm Description & Control Logic
        </span>
      </div>
    </div>
  );
};

export default Algorithm;
