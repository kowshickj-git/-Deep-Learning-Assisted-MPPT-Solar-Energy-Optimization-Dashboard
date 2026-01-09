import React from 'react';
import { Settings, ArrowRight, CheckCircle, Circle } from 'lucide-react';
import Card from '../components/Card';
import { projectData } from '../data/projectData';

const Methodology = () => {
  const { methodology } = projectData;
  
  const stepColors = ['#f59e0b', '#8b5cf6', '#4a90d9', '#06b6d4', '#10b981', '#ec4899'];

  return (
    <div>
      {/* Methodology Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <Settings size={20} />
          Working Methodology
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          The system operates through a continuous closed-loop process that ensures optimal power extraction 
          and high-quality AC output under varying environmental conditions.
        </p>
      </div>

      {/* Methodology Steps */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <h3 className="section-title">Step-by-Step Operation</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {methodology.steps.map((step, index) => (
            <div 
              key={step.step}
              style={{ 
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'flex-start'
              }}
            >
              {/* Step Number */}
              <div style={{ 
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '50%',
                  background: stepColors[index],
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  flexShrink: 0
                }}>
                  {step.step}
                </div>
                {index < methodology.steps.length - 1 && (
                  <div style={{ 
                    width: '2px', 
                    height: '60px', 
                    background: 'var(--border-light)'
                  }} />
                )}
              </div>
              
              {/* Step Content */}
              <Card style={{ flex: 1 }}>
                <div>
                  <h4 style={{ 
                    fontSize: '1.125rem', 
                    marginBottom: '0.5rem',
                    color: stepColors[index]
                  }}>
                    {step.title}
                  </h4>
                  <p style={{ 
                    fontSize: '0.9375rem', 
                    color: 'var(--text-secondary)',
                    marginBottom: '1rem'
                  }}>
                    {step.description}
                  </p>
                  <div style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: '0.5rem' 
                  }}>
                    {step.details.map((detail, detailIndex) => (
                      <div 
                        key={detailIndex}
                        style={{ 
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.375rem',
                          padding: '0.375rem 0.75rem',
                          background: `${stepColors[index]}10`,
                          borderRadius: '20px',
                          fontSize: '0.8125rem',
                          color: stepColors[index]
                        }}
                      >
                        <Circle size={6} fill={stepColors[index]} />
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Loop Indicator */}
      <section className="section">
        <Card>
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            padding: '1rem',
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '8px'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <CheckCircle size={24} style={{ color: 'var(--secondary-green)' }} />
              <span style={{ fontWeight: 600, color: 'var(--secondary-green)' }}>
                Continuous Loop Operation
              </span>
            </div>
            <ArrowRight size={20} style={{ color: 'var(--text-muted)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>
              Steps 1-6 repeat continuously for real-time optimization
            </span>
          </div>
        </Card>
      </section>

      {/* Key Process Features */}
      <section className="section">
        <h3 className="section-title">Process Characteristics</h3>
        <div className="grid grid-3">
          {[
            { 
              title: "Real-Time Processing",
              desc: "10kHz sampling rate ensures responsive tracking",
              icon: "⚡"
            },
            { 
              title: "Predictive Control",
              desc: "DL model anticipates optimal operating point",
              icon: "🧠"
            },
            { 
              title: "Continuous Feedback",
              desc: "Output monitoring enables self-correction",
              icon: "🔄"
            }
          ].map((feature, index) => (
            <Card key={index}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>
                  {feature.icon}
                </div>
                <h4 style={{ marginBottom: '0.5rem' }}>{feature.title}</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>
                  {feature.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: Working Principle & Methodology
        </span>
      </div>
    </div>
  );
};

export default Methodology;
