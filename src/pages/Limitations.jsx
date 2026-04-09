import React, { useState } from 'react';
import limitsData from '../data/limitations_data.json';
import './qrh.css'; // Reutilizamos estilos dinámicos de colores para un layout consistents

const Limitations = () => {
  const [activeCategoryId, setActiveCategoryId] = useState(limitsData.categories[0].id);

  // Retorna true si un array "limits[c.id]" arroja algo
  const currentLimits = limitsData.limits[activeCategoryId] || [];
  
  return (
    <div className="qrh-container">
       <header className="qrh-header">
        <h2 style={{color: 'var(--color-amber)'}}>Operating Limitations</h2>
        <p>AW109E Power (Section 1 limits)</p>
      </header>

      <div className="qrh-layout">
        {/* TAB SIDEBAR */}
        <div className="qrh-tabs glass">
          {limitsData.categories.map((cat) => (
            <button 
              key={cat.id}
              className={`qrh-tab ${activeCategoryId === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategoryId(cat.id)}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div className="qrh-content glass" style={{ padding: '0 2rem' }}>
          <h3 style={{ margin: '1.5rem 0', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            {limitsData.categories.find(c => c.id === activeCategoryId)?.title}
          </h3>
          
          <div style={{ display: 'grid', gap: '1rem' }}>
            {currentLimits.map((limit, idx) => {
              // Determina el color del borde basado en el tipo
              const colorVar = `var(--color-${limit.type})`;

              return (
                <div key={idx} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '1rem', 
                  background: 'var(--bg-secondary)', 
                  borderLeft: `4px solid ${colorVar}`,
                  borderRadius: '6px'
                }}>
                  <span style={{ fontWeight: '600', fontSize: '1.05rem', color: 'var(--text-primary)' }}>{limit.item}</span>
                  <span style={{ fontWeight: '800', color: colorVar }}>{limit.value}</span>
                </div>
              );
            })}
            
            {currentLimits.length === 0 && (
              <p style={{ color: 'var(--text-secondary)' }}>No limitations records found in this category.</p>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Limitations;
