import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, ShieldAlert, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

export const AlertsCenterPage = () => {
  const { alerts, resolveAlert } = useApp();

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Bell size={36} style={{ color: '#dc2626' }} /> Caretaker Alerts Center
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1rem' }}>
          Real-time alerts for missed medications, missed reminders, and emergency SOS dispatches.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {alerts.map(alt => (
          <div 
            key={alt.id} 
            className="card"
            style={{ 
              borderLeft: `8px solid ${alt.severity === 'danger' ? '#dc2626' : alt.severity === 'warning' ? '#ea580c' : '#0284c7'}`,
              background: alt.resolved ? '#f8fafc' : alt.severity === 'danger' ? '#fef2f2' : '#ffffff'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.3rem', fontWeight: '800', color: alt.severity === 'danger' ? '#dc2626' : '#0f172a' }}>
                    {alt.type}
                  </span>
                  <span className={`badge ${alt.resolved ? 'badge-completed' : 'badge-missed'}`}>
                    {alt.resolved ? 'Resolved' : 'Active Alert'}
                  </span>
                </div>
                <div style={{ color: '#475569', fontSize: '1.1rem', marginTop: '6px' }}>{alt.message}</div>
                <div style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '4px' }}>Logged: {alt.timestamp}</div>
              </div>

              {!alt.resolved ? (
                <button className="btn btn-success" onClick={() => resolveAlert(alt.id)}>
                  <CheckCircle2 size={20} /> Mark Resolved
                </button>
              ) : (
                <span style={{ color: '#16a34a', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={20} /> Resolved
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
