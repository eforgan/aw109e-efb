import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Performance = () => {
  const [activeTab, setActiveTab] = useState('wb'); // 'wb' o 'hover'

  // --- WEIGHT & BALANCE STATE ---
  const [params, setParams] = useState({
    bew: 1600, bewCg: 3550, pilot: 80, pilotArm: 1585,
    paxFwd: 160, paxFwdArm: 2455, paxAft: 0, paxAftArm: 3200,
    baggage: 30, baggageArm: 5300, fuel: 300,
  });

  const handleChange = (e) => setParams({ ...params, [e.target.name]: parseFloat(e.target.value) || 0 });
  const getFuelArm = (fuelKg) => {
    if (fuelKg <= 0) return 3320;
    if (fuelKg <= 100) return 3320 + (fuelKg / 100) * (3399 - 3320);
    if (fuelKg <= 200) return 3399 + ((fuelKg - 100) / 100) * (3551 - 3399);
    if (fuelKg <= 300) return 3551 + ((fuelKg - 200) / 100) * (3739 - 3551);
    if (fuelKg <= 400) return 3739 + ((fuelKg - 300) / 100) * (3863 - 3739);
    return 3863 + ((fuelKg - 400) / 76) * (3921 - 3863);
  };
  const fuelArmActual = getFuelArm(params.fuel);

  const totalWeight = params.bew + params.pilot + params.paxFwd + params.paxAft + params.baggage + params.fuel;
  const totalMoment = (params.bew * params.bewCg) + (params.pilot * params.pilotArm) + 
                      (params.paxFwd * params.paxFwdArm) + (params.paxAft * params.paxAftArm) + 
                      (params.baggage * params.baggageArm) + (params.fuel * fuelArmActual);
  const currentCg = totalWeight > 0 ? (totalMoment / totalWeight).toFixed(1) : 0;
  
  const envelopeData = [
    { x: 3180, y: 1500 }, { x: 3450, y: 1500 }, { x: 3450, y: 2850 },
    { x: 3300, y: 3000 }, { x: 3220, y: 2850 }, { x: 3180, y: 2400 }, { x: 3180, y: 1500 }
  ];
  const currentData = [{ x: parseFloat(currentCg), y: totalWeight }];
  const isOverweight = totalWeight > 3000;
  const limitsColor = isOverweight ? 'var(--color-red)' : 'var(--color-normal)';

  // --- HOVER PERFORMANCE OGE (Extracted from Sec 4 Fig 4-8) ---
  // Simplified lookup boundary for Hover OGE @ MTOW (3000kg) vs 2850kg
  const hoverOgeLimit = [
    { temp: -20, alt3000: 10000, alt2850: 14000 },
    { temp: 0, alt3000: 8000, alt2850: 12000 },
    { temp: 20, alt3000: 6000, alt2850: 9000 },
    { temp: 40, alt3000: 3000, alt2850: 6000 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1rem' }}>
      
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button className={`reset-btn glass ${activeTab === 'wb' ? 'active' : ''}`} onClick={() => setActiveTab('wb')} style={{ padding:'1rem', borderColor: activeTab==='wb'?'var(--color-blue)':'inherit'}}>
          Weight & Balance (Sec 6)
        </button>
        <button className={`reset-btn glass ${activeTab === 'hover' ? 'active' : ''}`} onClick={() => setActiveTab('hover')} style={{ padding:'1rem', borderColor: activeTab==='hover'?'var(--color-blue)':'inherit'}}>
          Hover Performance (Sec 4)
        </button>
      </div>

      {activeTab === 'wb' && (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem', flex: 1 }}>
        <div className="glass module-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
          <h2 style={{color: 'var(--color-blue)', marginBottom: '0.5rem'}}>Limits & Load</h2>
          
          <div>
            <label style={{display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Pilot & Copilot (Sta 1585)</label>
            <input type="number" name="pilot" value={params.pilot} onChange={handleChange} style={{ width: '100%', padding: '0.5rem', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '4px' }} />
          </div>
          <div>
            <label style={{display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Pax FWD (Sta 2455)</label>
            <input type="number" name="paxFwd" value={params.paxFwd} onChange={handleChange} style={{ width: '100%', padding: '0.5rem', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '4px' }} />
          </div>
          <div>
            <label style={{display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Pax AFT (Sta 3200)</label>
            <input type="number" name="paxAft" value={params.paxAft} onChange={handleChange} style={{ width: '100%', padding: '0.5rem', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '4px' }} />
          </div>
          <div>
            <label style={{display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Baggage (Sta 5300)</label>
            <input type="number" name="baggage" value={params.baggage} onChange={handleChange} style={{ width: '100%', padding: '0.5rem', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '4px' }} />
          </div>
          <div>
            <label style={{display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Fuel (Dynamic Arm)</label>
            <input type="number" name="fuel" value={params.fuel} onChange={handleChange} style={{ width: '100%', padding: '0.5rem', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '4px' }} />
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Arm activo: {fuelArmActual.toFixed(0)} mm</span>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold', color: limitsColor }}>
              <span>Gross Wt:</span>
              <span>{totalWeight} kg</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Current CG:</span>
              <span>{currentCg} mm</span>
            </div>
          </div>
        </div>

        <div className="glass module-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1rem' }}>Longitudinal CG Envelope (mm)</h3>
          <div style={{ flex: 1, minHeight: '400px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis type="number" dataKey="x" name="CG (mm)" domain={[3100, 3600]} stroke="var(--text-secondary)" tickCount={6} />
                <YAxis type="number" dataKey="y" name="Weight (kg)" domain={[1500, 3100]} stroke="var(--text-secondary)" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Envelope" data={envelopeData} line={{ stroke: 'var(--color-blue)', strokeWidth: 2 }} shape={<div/>} isAnimationActive={false} />
                <Scatter name="Current CG" data={currentData} fill={limitsColor} shape="cross" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      )}

      {activeTab === 'hover' && (
      <div className="glass module-card" style={{ flex: 1, padding: '2rem' }}>
         <h2 style={{color: 'var(--color-amber)', marginBottom: '1rem'}}>Hovering Ceiling OGE (Out of Ground Effect)</h2>
         <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
           Based on Section 4 (Fig 4-8). Generator Load 150A. Heater ECS OFF.
         </p>
         
         <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
           <thead>
             <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
               <th style={{ padding: '1rem' }}>Outside Air Temp (OAT)</th>
               <th style={{ padding: '1rem' }}>Max Altitude @ 2850 kg (Pressure Alt)</th>
               <th style={{ padding: '1rem' }}>Max Altitude @ 3000 kg (Pressure Alt)</th>
             </tr>
           </thead>
           <tbody>
             {hoverOgeLimit.map((row, idx) => (
               <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                 <td style={{ padding: '1rem', fontWeight: 'bold' }}>{row.temp} °C</td>
                 <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{row.alt2850} ft</td>
                 <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{row.alt3000} ft</td>
               </tr>
             ))}
           </tbody>
         </table>
      </div>
      )}
    </div>
  );
};

export default Performance;
