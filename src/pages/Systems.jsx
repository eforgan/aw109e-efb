import React, { useState } from 'react';
import systemsData from '../data/systems_data.json';

const Systems = () => {
  const [activeSys, setActiveSys] = useState(systemsData[0].id);

  const currentSystem = systemsData.find(s => s.id === activeSys);

  return (
    <div className="qrh-container">
      <header className="qrh-header">
        <h2 style={{color: 'var(--color-blue)'}}>Aircraft Systems Reference</h2>
        <p>AW109E Power (Section 7 Overview)</p>
      </header>

      <div className="qrh-layout">
        {/* TAB SIDEBAR */}
        <div className="qrh-tabs glass" style={{ width: '220px' }}>
          {systemsData.map((sys) => (
            <button 
              key={sys.id}
              className={`qrh-tab ${activeSys === sys.id ? 'active' : ''}`}
              onClick={() => setActiveSys(sys.id)}
            >
              {sys.title}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div className="qrh-content glass" style={{ padding: '2rem' }}>
          {currentSystem && (
            <div style={{ animation: 'fadeIn 0.3s ease-in' }}>
              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>
                {currentSystem.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '2rem' }}>
                {currentSystem.description}
              </p>
              
              <div style={{ display: 'grid', gap: '1rem' }}>
                {currentSystem.details.map((det, idx) => (
                  <div key={idx} style={{ 
                    background: 'var(--bg-secondary)', 
                    padding: '1.2rem', 
                    borderRadius: '8px', 
                    borderLeft: '4px solid var(--color-blue)' 
                  }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '0.3rem', color: 'var(--text-primary)' }}>{det.key}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{det.val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Systems;
