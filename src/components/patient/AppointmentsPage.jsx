import React from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, MapPin, User, FileText, Volume2 } from 'lucide-react';

export const AppointmentsPage = () => {
  const { appointments, speakText } = useApp();

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Calendar size={36} style={{ color: '#0284c7' }} /> Upcoming Appointments
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1rem' }}>
          Your scheduled medical checkups, therapy sessions, and doctor visits.
        </p>
      </div>

      <div className="grid-2">
        {appointments.map(apt => (
          <div key={apt.id} className="card" style={{ borderColor: '#e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '4px 12px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase' }}>
                  {apt.category || 'Medical Visit'}
                </span>
                <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a', marginTop: '8px' }}>
                  {apt.title}
                </h2>
              </div>
              <button 
                className="btn btn-secondary btn-icon-only"
                onClick={() => speakText(`Appointment: ${apt.title} with ${apt.doctor} on ${apt.date} at ${apt.time}. Location: ${apt.location}`)}
              >
                <Volume2 size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px', fontSize: '1.05rem', color: '#334155' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0284c7', fontWeight: '700' }}>
                <Calendar size={20} /> Date & Time: {apt.date} at {apt.time}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <User size={20} style={{ color: '#64748b' }} /> Doctor / Specialist: {apt.doctor}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MapPin size={20} style={{ color: '#64748b' }} /> Location: {apt.location}
              </div>

              {apt.notes && (
                <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #cbd5e1', marginTop: '4px' }}>
                  <strong style={{ color: '#0f172a' }}>Notes:</strong> {apt.notes}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
