import React from 'react';
import { FileText, ArrowRight, CheckCircle } from 'lucide-react';
import Card from '../components/Card';
import { projectData } from '../data/projectData';

const IEEEMapping = () => {
  const { ieeeMapping } = projectData;

  const sectionColors = {
    'Title & Abstract': '#f59e0b',
    'Introduction': '#ef4444',
    'Related Works': '#8b5cf6',
    'Objectives': '#06b6d4',
    'Proposed Method': '#4a90d9',
    'System Architecture': '#10b981',
    'Algorithm Description': '#ec4899',
    'Hardware Description': '#84cc16',
    'Results': '#14b8a6',
    'Statistical Analysis': '#f97316',
    'Discussion': '#6366f1',
    'Conclusion': '#22c55e'
  };

  return (
    <div>
      {/* IEEE Mapping Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <FileText size={20} />
          IEEE Paper Section Mapping
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          Complete traceability between IEEE paper sections and dashboard pages.
          This ensures academic integrity and enables examiners to verify content alignment.
        </p>
      </div>

      {/* Mapping Diagram */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <Card title="Section-by-Section Mapping">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {ieeeMapping.map((mapping, index) => {
              const color = sectionColors[mapping.ieee] || '#4a90d9';
              return (
                <div 
                  key={index}
                  style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem',
                    background: 'var(--bg-tertiary)',
                    borderRadius: '8px',
                    borderLeft: `4px solid ${color}`
                  }}
                >
                  {/* IEEE Section */}
                  <div style={{ 
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <div style={{ 
                      width: '32px', 
                      height: '32px', 
                      borderRadius: '6px',
                      background: `${color}20`,
                      color: color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.875rem'
                    }}>
                      {index + 1}
                    </div>
                    <div>
                      <div style={{ 
                        fontSize: '0.7rem', 
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase'
                      }}>
                        IEEE Section
                      </div>
                      <div style={{ 
                        fontWeight: 600, 
                        color: 'var(--text-primary)',
                        fontSize: '0.9375rem'
                      }}>
                        {mapping.ieee}
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <ArrowRight size={24} style={{ color: color, flexShrink: 0 }} />

                  {/* Dashboard Page */}
                  <div style={{ 
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <div>
                      <div style={{ 
                        fontSize: '0.7rem', 
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase'
                      }}>
                        Dashboard Page
                      </div>
                      <div style={{ 
                        fontWeight: 600, 
                        color: color,
                        fontSize: '0.9375rem'
                      }}>
                        {mapping.dashboard}
                      </div>
                    </div>
                  </div>

                  {/* Purpose */}
                  <div style={{ 
                    flex: 1,
                    padding: '0.5rem 1rem',
                    background: `${color}10`,
                    borderRadius: '20px',
                    fontSize: '0.8125rem',
                    color: color,
                    textAlign: 'center'
                  }}>
                    {mapping.purpose}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* Traceability Matrix */}
      <section className="section">
        <Card title="Traceability Validation">
          <div className="grid grid-2">
            <div>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
                Academic Integrity Principles
              </h4>
              {[
                'Every dashboard page traces to an IEEE section',
                'No new claims are introduced outside the paper',
                'Results are reproduced without alteration',
                'Content is reorganized only for clarity',
                'All metrics match paper-reported values'
              ].map((principle, index) => (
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
                  <CheckCircle size={18} style={{ color: 'var(--secondary-green)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    {principle}
                  </span>
                </div>
              ))}
            </div>
            
            <div style={{ 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(74, 144, 217, 0.1) 100%)',
              borderRadius: '12px',
              padding: '2rem'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📄</div>
                <div style={{ 
                  fontSize: '2rem', 
                  fontWeight: 700, 
                  color: 'var(--secondary-green)',
                  marginBottom: '0.5rem'
                }}>
                  100%
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  Section Coverage
                </div>
                <div style={{ 
                  marginTop: '1rem',
                  fontSize: '0.875rem',
                  color: 'var(--text-muted)'
                }}>
                  All IEEE sections mapped to dashboard
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Examiner Notes */}
      <section className="section">
        <Card>
          <div style={{ 
            padding: '1.5rem',
            background: 'rgba(74, 144, 217, 0.1)',
            borderRadius: '12px'
          }}>
            <h4 style={{ color: 'var(--primary-dark)', marginBottom: '1rem' }}>
              📌 Examiner Reference Notes
            </h4>
            <div className="grid grid-2">
              <div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  <strong>Q: Is this dashboard separate from the paper?</strong><br/>
                  A: No. It is a structured visualization of the same IEEE content.
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
                  <strong>Q: Does the dashboard add new information?</strong><br/>
                  A: No. It reorganizes existing information for clarity.
                </p>
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  <strong>Q: Why so many pages?</strong><br/>
                  A: Each page corresponds to an IEEE section, avoiding clutter.
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
                  <strong>Q: Why is this acceptable academically?</strong><br/>
                  A: Traceability to the paper is maintained throughout.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 This page documents the complete IEEE paper traceability
        </span>
      </div>
    </div>
  );
};

export default IEEEMapping;
