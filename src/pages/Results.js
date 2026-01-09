import React from 'react';
import { BarChart3, TrendingUp, Zap, Clock, Activity } from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import KPICard from '../components/KPICard';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import { projectData } from '../data/projectData';

const Results = () => {
  const { results } = projectData;

  const voltageTableHeaders = ['Time (s)', 'Voltage (V)', 'Current (A)', 'Power (W)'];
  const voltageTableData = results.voltageCurrentData.map(row => [
    row.time,
    row.voltage.toFixed(1),
    row.current.toFixed(2),
    row.power.toFixed(2)
  ]);

  return (
    <div>
      {/* Results Header */}
      <div className="highlight-box">
        <h3 className="highlight-box-title">
          <BarChart3 size={20} />
          Results & Performance Analysis
        </h3>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          Experimental results from hardware prototype testing, demonstrating system performance
          under varying irradiance and temperature conditions.
        </p>
      </div>

      {/* KPI Summary */}
      <section className="section" style={{ marginTop: '2rem' }}>
        <h3 className="section-title">Key Performance Metrics</h3>
        <div className="grid grid-4">
          {results.kpis.map((kpi, index) => {
            const icons = [Clock, Zap, Activity, TrendingUp];
            const colors = ['blue', 'green', 'gold', 'purple'];
            return (
              <KPICard 
                key={index}
                icon={icons[index]}
                label={kpi.name}
                value={kpi.value}
                unit={kpi.unit}
                change={kpi.improvement}
                changeType="positive"
                color={colors[index]}
              />
            );
          })}
        </div>
      </section>

      {/* Charts Row 1 */}
      <section className="section">
        <div className="grid grid-2">
          <Card title="Voltage & Current Over Time" icon={TrendingUp}>
            <div className="chart-container large">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={results.voltageCurrentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="time" 
                    label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }} 
                  />
                  <YAxis yAxisId="left" label={{ value: 'Voltage (V)', angle: -90, position: 'insideLeft' }} />
                  <YAxis yAxisId="right" orientation="right" label={{ value: 'Current (A)', angle: 90, position: 'insideRight' }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="voltage" 
                    stroke="#4a90d9" 
                    strokeWidth={2}
                    name="Voltage (V)"
                    dot={{ fill: '#4a90d9', strokeWidth: 2 }}
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="current" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Current (A)"
                    dot={{ fill: '#10b981', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Power Output Progression" icon={Zap}>
            <div className="chart-container large">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={results.voltageCurrentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="time" 
                    label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }} 
                  />
                  <YAxis label={{ value: 'Power (W)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="power" 
                    stroke="#f59e0b" 
                    fill="rgba(245, 158, 11, 0.2)"
                    strokeWidth={2}
                    name="Power (W)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </section>

      {/* Charts Row 2 */}
      <section className="section">
        <div className="grid grid-2">
          <Card title="Efficiency vs Irradiance" icon={Activity}>
            <div className="chart-container large">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={results.efficiencyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="irradiance" 
                    label={{ value: 'Irradiance (W/m²)', position: 'insideBottom', offset: -5 }} 
                  />
                  <YAxis 
                    domain={[85, 100]} 
                    label={{ value: 'Efficiency (%)', angle: -90, position: 'insideLeft' }} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="efficiency" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    name="Efficiency (%)"
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Power vs Irradiance" icon={TrendingUp}>
            <div className="chart-container large">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={results.irradianceTemperatureData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="irradiance" 
                    label={{ value: 'Irradiance (W/m²)', position: 'insideBottom', offset: -5 }} 
                  />
                  <YAxis label={{ value: 'Power (W)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                  <Bar 
                    dataKey="power" 
                    fill="#8b5cf6" 
                    name="Power (W)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </section>

      {/* Data Table */}
      <section className="section">
        <Card title="Voltage-Current Measurement Data" icon={BarChart3}>
          <DataTable 
            headers={voltageTableHeaders}
            data={voltageTableData}
            highlightColumn={3}
          />
          <div style={{ 
            marginTop: '1rem',
            padding: '1rem',
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ color: 'var(--secondary-green)', margin: 0, fontWeight: 500 }}>
              ✓ Results demonstrate stable operation with consistent power extraction
            </p>
          </div>
        </Card>
      </section>

      {/* IEEE Tag */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="ieee-tag">
          📄 IEEE Section: Results & Performance Analysis
        </span>
      </div>
    </div>
  );
};

export default Results;
