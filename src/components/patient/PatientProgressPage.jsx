import React from 'react';
import { useApp } from '../../context/AppContext';
import { TrendingUp, CheckCircle2, Pill, Award, Clock, Sparkles } from 'lucide-react';

export const PatientProgressPage = () => {
  const { reminders, medications, exerciseHistory } = useApp();

  const totalReminders = reminders.length;
  const completedReminders = reminders.filter(r => r.status === 'completed').length;
  const reminderRate = totalReminders > 0 ? Math.round((completedReminders / totalReminders) * 100) : 100;

  const totalMeds = medications.length;
  const takenMeds = medications.filter(m => m.status === 'taken').length;
  const medRate = totalMeds > 0 ? Math.round((takenMeds / totalMeds) * 100) : 100;

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <TrendingUp size={36} style={{ color: '#0284c7' }} /> My Personal Progress
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1rem' }}>
          View your daily achievement statistics and memory exercise records.
        </p>
      </div>

      <div className="grid-3" style={{ marginBottom: '32px' }}>
        <div className="card" style={{ background: '#f0fdf4', borderColor: '#86efac' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ background: '#16a34a', color: 'white', padding: '14px', borderRadius: '16px' }}>
              <CheckCircle2 size={32} />
            </div>
            <div>
              <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#15803d' }}>{reminderRate}%</div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#166534' }}>Reminders Completed</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ background: '#f0f9ff', borderColor: '#7dd3fc' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ background: '#0284c7', color: 'white', padding: '14px', borderRadius: '16px' }}>
              <Pill size={32} />
            </div>
            <div>
              <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0369a1' }}>{medRate}%</div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#075985' }}>Medication Adherence</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ background: '#ccfbf1', borderColor: '#5eead4' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ background: '#0d9488', color: 'white', padding: '14px', borderRadius: '16px' }}>
              <Award size={32} />
            </div>
            <div>
              <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0f766e' }}>{exerciseHistory.length}</div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#134e4a' }}>Exercises Played</div>
            </div>
          </div>
        </div>
      </div>

      {/* History Log Table */}
      <div className="card">
        <h2 className="card-title" style={{ marginBottom: '16px' }}>
          <Sparkles style={{ color: '#0284c7' }} /> Memory Exercise Scores History
        </h2>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #cbd5e1', color: '#64748b' }}>
                <th style={{ padding: '12px' }}>Date</th>
                <th style={{ padding: '12px' }}>Exercise Name</th>
                <th style={{ padding: '12px' }}>Score</th>
                <th style={{ padding: '12px' }}>Details</th>
              </tr>
            </thead>
            <tbody>
              {exerciseHistory.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '14px', fontWeight: '700' }}>{item.date}</td>
                  <td style={{ padding: '14px', fontWeight: '800', color: '#0284c7' }}>{item.exercise}</td>
                  <td style={{ padding: '14px' }}>
                    <span className="badge badge-completed" style={{ fontSize: '1rem' }}>
                      {item.score} / {item.total}
                    </span>
                  </td>
                  <td style={{ padding: '14px', color: '#475569' }}>{item.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
