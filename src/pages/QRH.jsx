import React, { useState } from 'react';
import qrhData from '../data/qrh_data.json';
import './qrh.css';

const QRH = () => {
  const categories = qrhData.categories;
  const procedures = qrhData.procedures;
  
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);

  // Filtrar los procedimientos por la categoría activa
  const activeProcedures = procedures.filter(p => p.category_id === activeCategoryId);

  return (
    <div className="qrh-container">
      <header className="qrh-header">
        <h2 style={{color: 'var(--color-red)'}}>Emergency & Abnormal Procedures</h2>
        <p>AW109E Power - QRH Interactivo</p>
      </header>

      <div className="qrh-layout">
        <div className="qrh-tabs glass">
          {categories.map((category) => (
            <button 
              key={category.id}
              className={`qrh-tab ${activeCategoryId === category.id ? 'active' : ''} ${category.color}`}
              onClick={() => setActiveCategoryId(category.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>{category.label}</span>
                <span className={`status-dot ${category.color}`}></span>
              </div>
            </button>
          ))}
        </div>

        <div className="qrh-content glass">
          {activeProcedures.length === 0 ? (
            <p style={{color: 'var(--text-secondary)'}}>No hay procedimientos cargados en esta categoría aún.</p>
          ) : (
            activeProcedures.map((proc) => (
              <div key={proc.id} className={`procedure ${categories.find(c => c.id === proc.category_id)?.color}-border`}>
                <h3>{proc.title}</h3>
                {proc.condition && <p className="procedure-condition">{proc.condition}</p>}
                
                <div className="steps">
                  {proc.steps.map((step, index) => (
                    <div key={index} className="step">
                      {step.note ? (
                        <span className="step-note">{step.note}</span>
                      ) : (
                        <>
                          <span className="step-num">{step.num}</span>
                          <span className="step-text">{step.instruction}</span>
                          <span className="step-action">{step.action}</span>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default QRH;
