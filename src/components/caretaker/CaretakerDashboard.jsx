import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Users, 
  Activity, 
  Bell, 
  Clock, 
  Pill, 
  Calendar, 
  ShieldAlert, 
  TrendingUp, 
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  MessageSquare,
  Camera
} from 'lucide-react';
import { ProfilePhotoModal } from '../common/ProfilePhotoModal';

export const CaretakerDashboard = () => {
  const { 
    patient,
    caretaker,
    updateCaretakerPhoto, 
    reminders, 
    medications, 
    appointments, 
    alerts, 
    resolveAlert, 
    setCaretakerTab 
  } = useApp();

  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  const pendingAlerts = alerts.filter(a => !a.resolved);
  const missedMeds = medications.filter(m => m.status === 'missed');
  const missedReminders = reminders.filter(r => r.status === 'missed');

  const totalReminders = reminders.length;
  const completedReminders = reminders.filter(r => r.status === 'completed').length;
  const remRate = totalReminders > 0 ? Math.round((completedReminders / totalReminders) * 100) : 100;

  const totalMeds = medications.length;
  const takenMeds = medications.filter(m => m.status === 'taken').length;
  const medRate = totalMeds > 0 ? Math.round((takenMeds / totalMeds) * 100) : 100;

  return (
    <div>
      {/* Header Overview Card */}
      <div style={{ background: '#0f172a', color: 'white', padding: '28px', borderRadius: '20px', marginBottom: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src={caretaker.avatar || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"}
                alt={caretaker.name}
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"; }}
                style={{ width: '90px', height: '90px', borderRadius: '20px', objectFit: 'cover', border: '3px solid #38bdf8' }}
              />
              <button
                onClick={() => setIsPhotoModalOpen(true)}
                title="Change Caretaker Profile Photo"
                style={{
                  position: 'absolute',
                  bottom: '-6px',
                  right: '-6px',
                  padding: '4px 8px',
                  fontSize: '0.75rem',
                  borderRadius: '12px',
                  background: '#38bdf8',
                  color: '#0f172a',
                  fontWeight: '800',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Camera size={12} /> Edit
              </button>
            </div>

            <div>
              <div style={{ fontSize: '0.85rem', color: '#38bdf8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Caretaker: {caretaker.name} ({caretaker.role})
              </div>
              <h1 style={{ fontSize: '1.8rem', fontWeight: '800', marginTop: '2px' }}>Patient: {patient.name}</h1>
              <p style={{ color: '#94a3b8', fontSize: '1rem', marginTop: '2px' }}>
                Age {patient.age} | {patient.diagnosis} ({patient.stage})
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setCaretakerTab('reminders')}>
              <PlusCircle size={18} /> Add Reminder
            </button>
            <button className="btn btn-primary" style={{ background: '#0d9488' }} onClick={() => setCaretakerTab('medications')}>
              <PlusCircle size={18} /> Add Medication
            </button>
            <button className="btn btn-secondary" onClick={() => setCaretakerTab('messages')}>
              <MessageSquare size={18} /> Send Message
            </button>
          </div>
        </div>
      </div>

      {/* Critical Alerts Banner if any */}
      {pendingAlerts.length > 0 && (
        <div className="card" style={{ background: '#fef2f2', borderColor: '#fca5a5', marginBottom: '28px' }}>
          <div className="card-header">
            <h2 className="card-title" style={{ color: '#991b1b' }}>
              <ShieldAlert size={26} /> Active Alerts ({pendingAlerts.length})
            </h2>
            <button className="btn btn-secondary" onClick={() => setCaretakerTab('alerts')}>
              View Alerts Center
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {pendingAlerts.map(alt => (
              <div key={alt.id} style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #fecaca', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontWeight: '800', color: alt.severity === 'danger' ? '#dc2626' : '#ea580c' }}>
                    [{alt.type}]
                  </span>{' '}
                  <span style={{ color: '#0f172a', fontWeight: '600' }}>{alt.message}</span>
                  <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '2px' }}>{alt.timestamp}</div>
                </div>
                <button className="btn btn-success" style={{ padding: '6px 14px', minHeight: '38px', fontSize: '0.9rem' }} onClick={() => resolveAlert(alt.id)}>
                  Resolve Alert
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Analytics Counters */}
      <div className="grid-4" style={{ marginBottom: '28px' }}>
        <div className="card">
          <div style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '700' }}>MEDICATION ADHERENCE</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0d9488', marginTop: '4px' }}>{medRate}%</div>
          <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '4px' }}>{takenMeds} of {totalMeds} taken today</div>
        </div>

        <div className="card">
          <div style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '700' }}>REMINDER COMPLETION</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0284c7', marginTop: '4px' }}>{remRate}%</div>
          <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '4px' }}>{completedReminders} of {totalReminders} completed</div>
        </div>

        <div className="card">
          <div style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '700' }}>MISSED MEDICATIONS</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: missedMeds.length > 0 ? '#dc2626' : '#16a34a', marginTop: '4px' }}>
            {missedMeds.length}
          </div>
          <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '4px' }}>Requires monitoring</div>
        </div>

        <div className="card">
          <div style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '700' }}>UPCOMING APPOINTMENTS</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#ea580c', marginTop: '4px' }}>{appointments.length}</div>
          <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '4px' }}>Next: {appointments[0]?.date || 'None'}</div>
        </div>
      </div>

      {/* Main Grid Modules */}
      <div className="grid-2">
        {/* Today's Medication Overview */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Pill style={{ color: '#0d9488' }} /> Patient Medication Schedule
            </h2>
            <button className="btn btn-secondary" onClick={() => setCaretakerTab('medications')}>Manage</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {medications.map(med => (
              <div key={med.id} style={{ padding: '14px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: '800', fontSize: '1.05rem' }}>{med.name}</div>
                  <div style={{ fontSize: '0.9rem', color: '#64748b' }}>Dosage: {med.dosage} ({med.time})</div>
                </div>
                <span className={`badge badge-${med.status}`}>{med.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reminders Monitoring */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Clock style={{ color: '#0284c7' }} /> Patient Reminders Tracker
            </h2>
            <button className="btn btn-secondary" onClick={() => setCaretakerTab('reminders')}>Manage</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {reminders.map(rem => (
              <div key={rem.id} style={{ padding: '14px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: '800', fontSize: '1.05rem' }}>{rem.title}</div>
                  <div style={{ fontSize: '0.9rem', color: '#64748b' }}>Time: {rem.time} ({rem.category})</div>
                </div>
                <span className={`badge badge-${rem.status}`}>{rem.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Caretaker Profile Photo Modal */}
      <ProfilePhotoModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        currentPhotoUrl={caretaker.avatar}
        onSavePhoto={(newUrl) => updateCaretakerPhoto(newUrl)}
        title="Change Caretaker Profile Photo"
      />
    </div>
  );
};
