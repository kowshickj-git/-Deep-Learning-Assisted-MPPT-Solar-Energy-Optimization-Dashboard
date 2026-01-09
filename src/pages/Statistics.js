import React from 'react';
import { Calculator, TrendingUp, Activity, BarChart3 } from 'lucide-react';
import Card from '../components/Card';
import { projectData } from '../data/projectData';

const Statistics = () => {
  const { statistics } = projectData;

  const statsCards = [
    {
      title: 'Voltage Statistics',
      data: statistics.voltageStats,
      unit: 'V',
      color: '#4a90d9'
    },
    {
      title: 'Current Statistics',
      data: statistics.currentStats,
      unit: 'A',
      color: '#10b981'
    },
    {
      title: 'Efficiency Statistics',
      data: statistics.efficiencyStats,
      unit: '%',
      color: '#f59e0b'
    }
  ];

  return (
    <div>
      {/* Statistics Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <Calculator size={20} />
          Statistical Analysis
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          Comprehensive statistical analysis of experimental data to validate system performance
          and demonstrate measurement reliability.
        </p>
      </div>

      {/* Stats Overview Cards */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <h3 className="section-title">Parameter Statistics</h3>
        <div className="grid grid-3">
          {statsCards.map((card, index) => (
            <Card key={index} title={card.title}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Stats Grid */}
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '0.75rem'
                }}>
                  <div style={{ 
                    padding: '1rem',
                    background: 'var(--bg-tertiary)',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}>
                    <div style={{ 
                      fontSize: '0.7rem', 
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      marginBottom: '0.25rem'
                    }}>
                      Minimum
                    </div>
                    <div style={{ 
                      fontSize: '1.25rem', 
                      fontWeight: 700, 
                      color: card.color 
                    }}>
                      {card.data.min} {card.unit}
                    </div>
                  </div>
                  <div style={{ 
                    padding: '1rem',
                    background: 'var(--bg-tertiary)',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}>
                    <div style={{ 
                      fontSize: '0.7rem', 
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      marginBottom: '0.25rem'
                    }}>
                      Maximum
                    </div>
                    <div style={{ 
                      fontSize: '1.25rem', 
                      fontWeight: 700, 
                      color: card.color 
                    }}>
                      {card.data.max} {card.unit}
                    </div>
                  </div>
                  <div style={{ 
                    padding: '1rem',
                    background: 'var(--bg-tertiary)',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}>
                    <div style={{ 
                      fontSize: '0.7rem', 
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      marginBottom: '0.25rem'
                    }}>
                      Mean
                    </div>
                    <div style={{ 
                      fontSize: '1.25rem', 
                      fontWeight: 700, 
                      color: card.color 
                    }}>
                      {card.data.mean.toFixed(2)} {card.unit}
                    </div>
                  </div>
                  <div style={{ 
                    padding: '1rem',
                    background: 'var(--bg-tertiary)',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}>
                    <div style={{ 
                      fontSize: '0.7rem', 
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      marginBottom: '0.25rem'
                    }}>
                      Std Dev
                    </div>
                    <div style={{ 
                      fontSize: '1.25rem', 
                      fontWeight: 700, 
                      color: card.color 
                    }}>
                      ±{card.data.stdDev.toFixed(2)}
                    </div>
                  </div>
                </div>
                
                {/* Description */}
                <div style={{ 
                  padding: '0.75rem',
                  background: `${card.color}10`,
                  borderRadius: '6px',
                  fontSize: '0.8125rem',
                  color: 'var(--text-secondary)'
                }}>
                  {card.data.description}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Correlation Analysis */}
      <section className="section">
        <Card title="Correlation Analysis" icon={TrendingUp}>
          <div className="grid grid-2">
            <div style={{ 
              padding: '2rem',
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(74, 144, 217, 0.1) 100%)',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <div style={{ 
                fontSize: '0.875rem', 
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                marginBottom: '0.5rem'
              }}>
                Irradiance-Power Correlation
              </div>
              <div style={{ 
                fontSize: '4rem', 
                fontWeight: 700, 
                color: '#8b5cf6',
                lineHeight: 1
              }}>
                {statistics.correlation.irradiancePower}
              </div>
              <div style={{ 
                fontSize: '0.875rem', 
                color: 'var(--text-secondary)',
                marginTop: '0.5rem'
              }}>
                Near-perfect positive correlation
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem' }}>
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                {statistics.correlation.description}
              </p>
              <div style={{ 
                padding: '1rem',
                background: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '8px',
                borderLeft: '4px solid var(--secondary-green)'
              }}>
                <strong style={{ color: 'var(--secondary-green)' }}>Interpretation:</strong>
                <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  A correlation coefficient of 0.98 indicates that the MPPT algorithm 
                  successfully tracks the maximum power point across varying irradiance levels.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Statistical Validity */}
      <section className="section">
        <Card title="Statistical Validity" icon={Activity}>
          <div className="grid grid-3">
            {[
              {
                title: 'Sample Size',
                value: '11 measurements',
                desc: 'Time-series data points',
                icon: '📊'
              },
              {
                title: 'Conditions',
                value: 'Variable irradiance',
                desc: '400-1000 W/m² range',
                icon: '☀️'
              },
              {
                title: 'Methodology',
                value: 'Experimental',
                desc: 'Hardware prototype testing',
                icon: '🔬'
              }
            ].map((item, index) => (
              <div 
                key={index}
                style={{ 
                  padding: '1.5rem',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '12px',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  {item.title}
                </h4>
                <div style={{ 
                  fontSize: '1.125rem', 
                  fontWeight: 600, 
                  color: 'var(--primary-medium)',
                  marginBottom: '0.25rem'
                }}>
                  {item.value}
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Summary Stats Table */}
      <section className="section">
        <Card title="Summary Statistics Table" icon={BarChart3}>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>Min</th>
                  <th>Max</th>
                  <th>Mean</th>
                  <th>Std Dev</th>
                  <th>Range</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Voltage (V)</td>
                  <td>{statistics.voltageStats.min}</td>
                  <td>{statistics.voltageStats.max}</td>
                  <td>{statistics.voltageStats.mean.toFixed(2)}</td>
                  <td>±{statistics.voltageStats.stdDev.toFixed(2)}</td>
                  <td>{(statistics.voltageStats.max - statistics.voltageStats.min).toFixed(1)}</td>
                </tr>
                <tr>
                  <td>Current (A)</td>
                  <td>{statistics.currentStats.min}</td>
                  <td>{statistics.currentStats.max}</td>
                  <td>{statistics.currentStats.mean.toFixed(2)}</td>
                  <td>±{statistics.currentStats.stdDev.toFixed(2)}</td>
                  <td>{(statistics.currentStats.max - statistics.currentStats.min).toFixed(2)}</td>
                </tr>
                <tr>
                  <td>Efficiency (%)</td>
                  <td>{statistics.efficiencyStats.min}</td>
                  <td>{statistics.efficiencyStats.max}</td>
                  <td>{statistics.efficiencyStats.mean.toFixed(2)}</td>
                  <td>±{statistics.efficiencyStats.stdDev.toFixed(2)}</td>
                  <td>{statistics.efficiencyStats.max - statistics.efficiencyStats.min}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: Statistical Analysis
        </span>
      </div>
    </div>
  );
};

export default Statistics;
