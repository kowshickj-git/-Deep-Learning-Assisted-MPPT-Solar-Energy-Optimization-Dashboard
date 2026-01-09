import React from 'react';
import { AlertTriangle, Zap, Activity, XCircle, ArrowRight } from 'lucide-react';
import Card from '../components/Card';
import { projectData } from '../data/projectData';

const Problem = () => {
  const { problem } = projectData;
  
  return (
    <div>
      {/* Problem Overview */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <AlertTriangle size={20} />
          {problem.title}
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          {problem.description}
        </p>
        <div style={{ 
          background: 'rgba(239, 68, 68, 0.1)', 
          padding: '1rem', 
          borderRadius: '8px',
          borderLeft: '4px solid #ef4444'
        }}>
          <strong style={{ color: '#ef4444' }}>Impact:</strong>
          <span style={{ color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>
            {problem.impact}
          </span>
        </div>
      </div>

      {/* Two Column Problems */}
      <div className="grid grid-2" style={{ marginTop: '2rem' }}>
        {/* MPPT Issues */}
        <Card title={problem.mpptIssues.title} icon={Zap}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {problem.mpptIssues.problems.map((item, index) => (
              <div 
                key={index}
                style={{ 
                  padding: '1rem',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '8px',
                  borderLeft: '3px solid #ef4444'
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  marginBottom: '0.5rem'
                }}>
                  <XCircle size={16} style={{ color: '#ef4444' }} />
                  <strong style={{ color: 'var(--text-primary)', fontSize: '0.9375rem' }}>
                    {item.issue}
                  </strong>
                </div>
                <p style={{ 
                  fontSize: '0.875rem', 
                  color: 'var(--text-muted)',
                  margin: 0,
                  paddingLeft: '1.5rem'
                }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Inverter Issues */}
        <Card title={problem.inverterIssues.title} icon={Activity}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {problem.inverterIssues.problems.map((item, index) => (
              <div 
                key={index}
                style={{ 
                  padding: '1rem',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '8px',
                  borderLeft: '3px solid #f59e0b'
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  marginBottom: '0.5rem'
                }}>
                  <XCircle size={16} style={{ color: '#f59e0b' }} />
                  <strong style={{ color: 'var(--text-primary)', fontSize: '0.9375rem' }}>
                    {item.issue}
                  </strong>
                </div>
                <p style={{ 
                  fontSize: '0.875rem', 
                  color: 'var(--text-muted)',
                  margin: 0,
                  paddingLeft: '1.5rem'
                }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Research Motivation */}
      <Card title="Research Motivation" icon={ArrowRight} className="mt-3">
        <div className="grid grid-3">
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              margin: '0 auto 1rem',
              background: 'rgba(74, 144, 217, 0.1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '1.5rem' }}>🧠</span>
            </div>
            <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary-dark)' }}>
              Adaptive Intelligence
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>
              Use learning-based prediction instead of fixed perturbation rules
            </p>
          </div>
          
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              margin: '0 auto 1rem',
              background: 'rgba(16, 185, 129, 0.1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '1.5rem' }}>⚡</span>
            </div>
            <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary-dark)' }}>
              Power Quality Compliance
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>
              Meet IEEE harmonic limits (&lt; 3% THD)
            </p>
          </div>
          
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              margin: '0 auto 1rem',
              background: 'rgba(139, 92, 246, 0.1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '1.5rem' }}>🔗</span>
            </div>
            <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary-dark)' }}>
              System-Level Optimization
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>
              Treat MPPT + inverter + control as one integrated system
            </p>
          </div>
        </div>
      </Card>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: Introduction & Problem Statement
        </span>
      </div>
    </div>
  );
};

export default Problem;
