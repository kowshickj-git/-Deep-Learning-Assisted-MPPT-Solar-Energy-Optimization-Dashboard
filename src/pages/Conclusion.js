import React from 'react';
import { CheckCircle, Rocket, Award, ArrowRight } from 'lucide-react';
import Card from '../components/Card';
import { projectData } from '../data/projectData';

const Conclusion = () => {
  const { conclusion } = projectData;

  return (
    <div>
      {/* Conclusion Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <CheckCircle size={20} />
          Conclusion & Future Work
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          {conclusion.academicContribution}
        </p>
      </div>

      {/* Achievements */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <Card title="Key Achievements" icon={Award}>
          <div className="grid grid-2">
            {conclusion.achievements.map((achievement, index) => (
              <div 
                key={index}
                style={{ 
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  padding: '1.25rem',
                  background: 'rgba(16, 185, 129, 0.05)',
                  borderRadius: '12px',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}
              >
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%',
                  background: 'var(--secondary-green)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <CheckCircle size={20} />
                </div>
                <div>
                  <p style={{ 
                    margin: 0, 
                    color: 'var(--text-primary)',
                    fontWeight: 500,
                    fontSize: '0.9375rem'
                  }}>
                    {achievement}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Summary Metrics */}
      <section className="section">
        <Card title="Final Performance Summary">
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
            padding: '1rem'
          }}>
            {[
              { label: 'MPPT Tracking', value: '~35ms', improvement: '50% faster' },
              { label: 'Efficiency', value: '98.6%', improvement: 'Peak achieved' },
              { label: 'THD', value: '<3%', improvement: 'IEEE compliant' },
              { label: 'Power Gain', value: '15-20%', improvement: 'vs conventional' }
            ].map((metric, index) => (
              <div 
                key={index}
                style={{ 
                  textAlign: 'center',
                  padding: '1.5rem 1rem',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '12px'
                }}
              >
                <div style={{ 
                  fontSize: '1.75rem', 
                  fontWeight: 700, 
                  color: 'var(--primary-dark)',
                  marginBottom: '0.25rem'
                }}>
                  {metric.value}
                </div>
                <div style={{ 
                  fontSize: '0.8125rem', 
                  color: 'var(--text-muted)',
                  marginBottom: '0.5rem'
                }}>
                  {metric.label}
                </div>
                <div style={{ 
                  fontSize: '0.75rem',
                  padding: '0.25rem 0.5rem',
                  background: 'rgba(16, 185, 129, 0.1)',
                  borderRadius: '12px',
                  color: 'var(--secondary-green)',
                  display: 'inline-block'
                }}>
                  {metric.improvement}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Future Work */}
      <section className="section">
        <Card title="Future Work & Extensions" icon={Rocket}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {conclusion.futureWork.map((work, index) => (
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
                  background: 'rgba(74, 144, 217, 0.1)',
                  color: 'var(--primary-light)',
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
                  {work}
                </span>
                <ArrowRight size={18} style={{ color: 'var(--text-muted)', marginLeft: 'auto' }} />
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Final Statement */}
      <section className="section">
        <Card>
          <div style={{ 
            padding: '2rem',
            background: 'linear-gradient(135deg, rgba(30, 58, 95, 0.1) 0%, rgba(74, 144, 217, 0.1) 100%)',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎓</div>
            <h3 style={{ color: 'var(--primary-dark)', marginBottom: '1rem' }}>
              Project Successfully Completed
            </h3>
            <p style={{ 
              color: 'var(--text-secondary)', 
              maxWidth: '600px', 
              marginInline: 'auto',
              marginBottom: '1.5rem'
            }}>
              This project demonstrates the successful integration of deep learning techniques 
              with power electronics for enhanced solar energy conversion, validated through 
              a working hardware prototype.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span className="badge badge-green">Hardware Validated</span>
              <span className="badge badge-blue">IEEE Compliant</span>
              <span className="badge badge-purple">DL-Assisted</span>
              <span className="badge badge-gold">Examiner Ready</span>
            </div>
          </div>
        </Card>
      </section>

      {/* Project Credits */}
      <section className="section">
        <Card>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>
              {projectData.title}
            </h4>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: '2rem',
              color: 'var(--text-muted)',
              fontSize: '0.875rem'
            }}>
              <span><strong>Domain:</strong> {projectData.domain}</span>
              <span><strong>Year:</strong> {projectData.year}</span>
            </div>
          </div>
        </Card>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: Conclusion & Future Work
        </span>
      </div>
    </div>
  );
};

export default Conclusion;
