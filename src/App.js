import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import Problem from './pages/Problem';
import Objectives from './pages/Objectives';
import SystemOverview from './pages/SystemOverview';
import Architecture from './pages/Architecture';
import Methodology from './pages/Methodology';
import Algorithm from './pages/Algorithm';
import Hardware from './pages/Hardware';
import Results from './pages/Results';
import Comparison from './pages/Comparison';
import Statistics from './pages/Statistics';
import IEEEMapping from './pages/IEEEMapping';
import Conclusion from './pages/Conclusion';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/problem" element={<Problem />} />
        <Route path="/objectives" element={<Objectives />} />
        <Route path="/system-overview" element={<SystemOverview />} />
        <Route path="/architecture" element={<Architecture />} />
        <Route path="/methodology" element={<Methodology />} />
        <Route path="/algorithm" element={<Algorithm />} />
        <Route path="/hardware" element={<Hardware />} />
        <Route path="/results" element={<Results />} />
        <Route path="/comparison" element={<Comparison />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/ieee-mapping" element={<IEEEMapping />} />
        <Route path="/conclusion" element={<Conclusion />} />
      </Routes>
    </Layout>
  );
}

export default App;
