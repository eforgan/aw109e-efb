import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Shell from './components/layout/Shell';
import Dashboard from './pages/Dashboard';
import QRH from './pages/QRH';
import Checklists from './pages/Checklists';
import Manuals from './pages/Manuals';
import WeightBalance from './pages/WeightBalance';
import Limitations from './pages/Limitations';
import Systems from './pages/Systems';
import './index.css';

function App() {
  const [theme, setTheme] = useState('dark');

  // Persistence for theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('efb-theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('efb-theme', newTheme);
      return newTheme;
    });
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Shell theme={theme} toggleTheme={toggleTheme} />}>
          <Route index element={<Dashboard />} />
          <Route path="qrh" element={<QRH />} />
          <Route path="limitations" element={<Limitations />} />
          <Route path="checklists" element={<Checklists />} />
          <Route path="manuals" element={<Manuals />} />
          <Route path="systems" element={<Systems />} />
          <Route path="performance" element={<WeightBalance />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
