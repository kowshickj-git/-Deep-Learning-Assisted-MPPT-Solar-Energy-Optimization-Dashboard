import React from 'react';
import { GitCompare, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import { projectData } from '../data/projectData';

const Comparison = () => {
  const { comparison } = projectData;

  const mpptHeaders = ['Parameter', 'Conventional MPPT', 'Proposed System', 'Improvement'];
  const mpptData = comparison.mpptComparison.map(row => [
    row.parameter,
    row.conventional,
    row.proposed,
    row.improvement
  ]);

  const inverterHeaders = ['Parameter', 'Conventional', 'Proposed HMLI', 'Improvement'];
  const inverterData = comparison.inverterComparison.map(row => [
    row.parameter,
    row.conventional,
    row.proposed,
    row.improvement
  ]);

  return (
    <div>
      {/* Comparison Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <GitCompare size={20} />
          Comparative Analysis
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          Side-by-side comparison of the proposed system against conventional approaches,
          demonstrating quantified improvements across all performance metrics.
        </p>
      </div>

      {/* Visual Comparison */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <div className="grid grid-2">
          {/* Conventional */}
          <Card>
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                margin: '0 auto 1rem',
                borderRadius: '50%',
                background: 'rgba(239, 68, 68, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <XCircle size={40} style={{ color: '#ef4444' }} />
              </div>
              <h3 style={{ color: '#ef4444', marginBottom: '1rem' }}>Conventional System</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  'Slow MPPT tracking (70-90ms)',
                  'High steady-state oscillation',
                  'THD > 5%',
                  'Lower efficiency (85-90%)',
                  'Reactive control approach'
                ].map((item, index) => (
                  <div 
                    key={index}
                    style={{ 
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem',
                      background: 'rgba(239, 68, 68, 0.05)',
                      borderRadius: '6px',
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <XCircle size={16} style={{ color: '#ef4444', flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Proposed */}
          <Card>
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                margin: '0 auto 1rem',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <CheckCircle size={40} style={{ color: '#10b981' }} />
              </div>
              <h3 style={{ color: '#10b981', marginBottom: '1rem' }}>Proposed System</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  'Fast MPPT tracking (~35ms)',
                  'Minimal oscillation at MPP',
                  'THD < 3%',
                  'High efficiency (up to 98.6%)',
                  'Predictive control approach'
                ].map((item, index) => (
                  <div 
                    key={index}
                    style={{ 
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem',
                      background: 'rgba(16, 185, 129, 0.05)',
                      borderRadius: '6px',
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <CheckCircle size={16} style={{ color: '#10b981', flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* MPPT Comparison Table */}
      <section className="section">
        <Card title="MPPT Algorithm Comparison" icon={GitCompare}>
          <DataTable 
            headers={mpptHeaders}
            data={mpptData}
            highlightColumn={3}
          />
        </Card>
      </section>

      {/* Inverter Comparison Table */}
      <section className="section">
        <Card title="Inverter Topology Comparison" icon={GitCompare}>
          <DataTable 
            headers={inverterHeaders}
            data={inverterData}
            highlightColumn={3}
          />
        </Card>
      </section>

      {/* Overall System Comparison */}
      <section className="section">
        <Card title="Overall System Performance">
          <div className="grid grid-3">
            {comparison.overallComparison.map((item, index) => (
              <div 
                key={index}
                style={{ 
                  padding: '1.5rem',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '12px',
                  textAlign: 'center'
                }}
              >
                <h4 style={{ 
                  color: 'var(--text-primary)', 
                  marginBottom: '1rem',
                  fontSize: '1rem'
                }}>
                  {item.parameter}
                </h4>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  gap: '0.75rem',
                  marginBottom: '1rem'
                }}>
                  <span style={{ 
                    padding: '0.5rem 1rem',
                    background: 'rgba(239, 68, 68, 0.1)',
                    borderRadius: '20px',
                    fontSize: '0.875rem',
                    color: '#ef4444'
                  }}>
                    {item.conventional}
                  </span>
                  <ArrowRight size={18} style={{ color: 'var(--text-muted)' }} />
                  <span style={{ 
                    padding: '0.5rem 1rem',
                    background: 'rgba(16, 185, 129, 0.1)',
                    borderRadius: '20px',
                    fontSize: '0.875rem',
                    color: '#10b981',
                    fontWeight: 600
                  }}>
                    {item.proposed}
                  </span>
                </div>
                <div style={{ 
                  fontSize: '0.8125rem',
                  color: 'var(--secondary-green)',
                  fontWeight: 500
                }}>
                  {item.improvement}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Key Takeaway */}
      <section className="section">
        <Card>
          <div style={{ 
            padding: '1.5rem',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(74, 144, 217, 0.1) 100%)',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: 'var(--primary-dark)', marginBottom: '0.75rem' }}>
              Key Comparison Insight
            </h4>
            <p style={{ color: 'var(--text-secondary)', margin: 0, maxWidth: '600px', marginInline: 'auto' }}>
              The proposed system demonstrates <strong>consistent improvements</strong> across all metrics 
              when compared to conventional approaches, with <strong>50% faster tracking</strong>, 
              <strong>40% lower THD</strong>, and <strong>~10% higher efficiency</strong>.
            </p>
          </div>
        </Card>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: Related Works & Discussion
        </span>
      </div>
    </div>
  );
};

export default Comparison;
