import React from 'react';
import { useApp } from '../../context/AppContext';
import { Pill, CheckCircle2, Volume2, ShieldCheck, Heart, AlertTriangle } from 'lucide-react';

export const MedicationPage = () => {
  const { medications, markMedicationTaken, speakText } = useApp();

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Pill size={36} style={{ color: '#0d9488' }} /> Daily Medications
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1rem' }}>
          Track your prescribed medicines, dosage, timing, and confirm when taken.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {medications.map(med => (
          <div 
            key={med.id} 
            className="card"
            style={{ 
              borderLeft: `8px solid ${med.status === 'taken' ? '#16a34a' : med.status === 'missed' ? '#dc2626' : '#0d9488'}`,
              background: med.status === 'taken' ? '#f0fdf4' : '#ffffff'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ background: '#ccfbf1', color: '#0f766e', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyCenter: 'center', flexShrink: 0 }}>
                  <Pill size={32} />
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a' }}>{med.name}</span>
                    <span className={`badge badge-${med.status}`}>{med.status}</span>
                  </div>

                  <div style={{ fontSize: '1.15rem', color: '#0284c7', fontWeight: '700', marginTop: '6px' }}>
                    Dosage: {med.dosage} | Scheduled Time: {med.time} ({med.frequency})
                  </div>

                  <div style={{ color: '#475569', marginTop: '6px', fontSize: '1.05rem' }}>
                    <strong>Instructions:</strong> {med.instructions}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <button 
                  className="btn btn-secondary"
                  onClick={() => speakText(`Medication ${med.name}. Dosage ${med.dosage}. Take at ${med.time}. ${med.instructions}`)}
                >
                  <Volume2 size={22} /> Listen
                </button>

                {med.status !== 'taken' ? (
                  <button className="btn btn-primary btn-lg" onClick={() => markMedicationTaken(med.id)}>
                    <CheckCircle2 size={24} /> Mark as Taken
                  </button>
                ) : (
                  <div className="badge badge-taken" style={{ fontSize: '1.1rem', padding: '10px 18px' }}>
                    <CheckCircle2 size={22} /> Taken at {med.takenAt}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
