import React from 'react';
import { Target, CheckCircle, Award, ArrowRight } from 'lucide-react';
import Card from '../components/Card';
import { projectData } from '../data/projectData';

const Objectives = () => {
  const { objectives } = projectData;
  
  return (
    <div>
      {/* Objectives Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <Target size={20} />
          Project Objectives
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          The following objectives were established to address the identified problems and guide the system design.
          Each objective is quantified with a measurable target metric.
        </p>
      </div>

      {/* Primary Objectives */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <h3 className="section-title">Primary Objectives</h3>
        <div className="grid grid-2">
          {objectives.primary.map((obj) => (
            <Card key={obj.id}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, var(--primary-light) 0%, var(--primary-medium) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  flexShrink: 0
                }}>
                  {obj.id}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                    {obj.title}
                  </h4>
                  <p style={{ 
                    fontSize: '0.875rem', 
                    color: 'var(--text-muted)', 
                    marginBottom: '0.75rem' 
                  }}>
                    {obj.description}
                  </p>
                  <div style={{ 
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.375rem 0.75rem',
                    background: 'rgba(16, 185, 129, 0.1)',
                    borderRadius: '20px',
                    fontSize: '0.8125rem',
                    color: 'var(--secondary-green)',
                    fontWeight: 500
                  }}>
                    <Target size={14} />
                    {obj.metric}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Contributions */}
      <section className="section">
        <Card title="Key Contributions" icon={Award}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {objectives.contributions.map((contribution, index) => (
              <div 
                key={index}
                style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '8px',
                  borderLeft: '3px solid var(--secondary-green)'
                }}
              >
                <CheckCircle size={20} style={{ color: 'var(--secondary-green)', flexShrink: 0 }} />
                <span style={{ color: 'var(--text-secondary)' }}>{contribution}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Objective Flow */}
      <section className="section">
        <Card title="Objective Achievement Flow" icon={ArrowRight}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            padding: '1rem 0'
          }}>
            {['Problem Identified', 'Objectives Set', 'System Designed', 'Hardware Built', 'Results Validated'].map((step, index) => (
              <React.Fragment key={index}>
                <div style={{ 
                  textAlign: 'center',
                  padding: '1rem 1.5rem',
                  background: index === 4 ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-tertiary)',
                  borderRadius: '8px',
                  border: index === 4 ? '2px solid var(--secondary-green)' : '1px solid var(--border-light)'
                }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%',
                    background: index === 4 ? 'var(--secondary-green)' : 'var(--primary-medium)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 0.5rem',
                    fontWeight: 600,
                    fontSize: '0.875rem'
                  }}>
                    {index + 1}
                  </div>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: 500,
                    color: index === 4 ? 'var(--secondary-green)' : 'var(--text-secondary)'
                  }}>
                    {step}
                  </span>
                </div>
                {index < 4 && (
                  <ArrowRight size={20} style={{ color: 'var(--text-muted)' }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </Card>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: Objectives & Contributions
        </span>
      </div>
    </div>
  );
};

export default Objectives;
