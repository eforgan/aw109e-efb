import React from 'react';
import { AlertTriangle, BookOpen, Fingerprint, LocateFixed } from 'lucide-react';
import './qrh.css';

const Dashboard = () => {
  return (
    <div className="qrh-container" style={{ display: 'grid', gap: '2rem', overflowY: 'auto', paddingBottom: '2rem' }}>
      
      {/* Cabecera / Intro */}
      <header className="glass" style={{ padding: '2rem', borderRadius: '12px', borderLeft: '6px solid var(--color-blue)' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>AW109E Power EFB</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Sistema de Información Digital y Rendimiento para operaciones aeronáuticas VFR/IFR.
        </p>
      </header>

      {/* Tarjetas de Terminologías */}
      <div>
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BookOpen /> Generalidades y Terminología
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          
          <div className="module-card red glass">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <AlertTriangle />
              <h3 style={{ margin: 0 }}>WARNING</h3>
            </div>
            <p>
              Un procedimiento operativo, práctica, etc., que si no se sigue correctamente, 
              podría resultar en <strong>lesión personal o muerte</strong>.
            </p>
          </div>

          <div className="module-card amber glass">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <LocateFixed />
              <h3 style={{ margin: 0 }}>CAUTION</h3>
            </div>
            <p>
              Un procedimiento operativo, práctica, etc., que si no se observa estrictamente, 
              podría resultar en <strong>daño o destrucción</strong> del equipo.
            </p>
          </div>

          <div className="module-card normal glass">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Fingerprint />
              <h3 style={{ margin: 0 }}>NOTE</h3>
            </div>
            <p>
              Un procedimiento operativo, condición, etc., que es <strong>esencial resaltar</strong> para la fase del vuelo.
            </p>
          </div>

        </div>
      </div>

      {/* Instrucciones de Módulos */}
      <div className="glass" style={{ padding: '2rem', borderRadius: '12px' }}>
        <h2 style={{ marginBottom: '1rem' }}>Uso de la Aplicación</h2>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)' }}>
          <li style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <strong style={{ color: 'var(--color-blue)', display: 'block' }}>1. QRH & Emergencias</strong>
            Sucesos clasificados por paneles de color. Navega entre Sistema Motriz, Fallas Eléctricas, Fuego, y problemas Hidráulicos / Subsistemas. Alertas rojas determinan "Land immediately / Land as soon as possible".
          </li>
          <li style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <strong style={{ color: 'var(--color-normal)', display: 'block' }}>2. Normal Checklists</strong>
            Flujos operacionales de despegue y aterrizaje. Toca los checks para completar las restricciones visuales cruzadas de Cabina.
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)', display: 'block' }}>3. Performance y Límites</strong>
            Cáculo autónomo del Envelope de Masa/Gravedad ($3000\text{kg}$ Max). Verificación directa de $V_{NE}$ transitorios, presión de aceite e instrumentación.
          </li>
        </ul>
      </div>

    </div>
  );
};

export default Dashboard;
