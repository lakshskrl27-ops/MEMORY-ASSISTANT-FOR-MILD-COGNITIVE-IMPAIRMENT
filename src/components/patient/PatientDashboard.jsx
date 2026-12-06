import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sun, 
  CheckCircle2, 
  Clock, 
  Pill, 
  Calendar, 
  BookOpen, 
  Volume2, 
  Sparkles, 
  PhoneCall, 
  ArrowRight,
  Heart,
  ShieldAlert,
  Camera
} from 'lucide-react';
import { ProfilePhotoModal } from '../common/ProfilePhotoModal';

export const PatientDashboard = () => {
  const { 
    patient,
    updatePatientPhoto, 
    reminders, 
    medications, 
    appointments, 
    memories, 
    setPatientTab, 
    markReminderComplete, 
    markMedicationTaken,
    triggerEmergencySOS,
    speakText
  } = useApp();

  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  const todayReminders = reminders.filter(r => r.status === 'pending');
  const pendingMedications = medications.filter(m => m.status === 'pending');
  const nextMedication = pendingMedications[0] || medications[0];
  const nextAppointment = appointments[0];
  const sampleMemory = memories[0];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div>
      {/* Greeting Banner */}
      <div className="welcome-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <img 
              src={patient.avatar || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"}
              alt={patient.name}
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"; }}
              style={{ width: '85px', height: '85px', borderRadius: '50%', objectFit: 'cover', border: '3px solid white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
            />
            <button
              onClick={() => setIsPhotoModalOpen(true)}
              title="Change Profile Photo"
              style={{
                position: 'absolute',
                bottom: '-4px',
                right: '-4px',
                padding: '4px 8px',
                fontSize: '0.75rem',
                borderRadius: '12px',
                background: '#ffffff',
                color: '#0284c7',
                fontWeight: '800',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
              }}
            >
              <Camera size={12} /> Edit
            </button>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Sun size={28} style={{ color: '#fde047' }} />
              <span className="welcome-title">{getGreeting()}, {patient.name.split(' ')[0]}!</span>
            </div>
            <p className="welcome-sub">Here is your simple daily schedule for today. Have a peaceful day!</p>
          </div>
        </div>

        <button 
          className="btn btn-secondary"
          style={{ background: 'white', color: '#0369a1', fontWeight: '800' }}
          onClick={() => speakText(`${getGreeting()}, ${patient.name}. You have ${todayReminders.length} pending reminders today, and your next medication is ${nextMedication ? nextMedication.name : 'all set'}.`)}
        >
          <Volume2 size={22} /> Listen to Overview
        </button>
      </div>

      {/* PRIORITIZED DASHBOARD STACK */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        
        {/* 1. TODAY'S TASKS / REMINDERS */}
        <section className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Clock style={{ color: '#0284c7' }} /> Today's Reminders
            </h2>
            <button className="btn btn-secondary" onClick={() => setPatientTab('reminders')}>
              View All Reminders <ArrowRight size={18} />
            </button>
          </div>

          {todayReminders.length === 0 ? (
            <div style={{ padding: '20px', background: '#f0fdf4', borderRadius: '14px', color: '#166534', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <CheckCircle2 size={24} /> All reminders for today are completed! Excellent work!
            </div>
          ) : (
            <div className="grid-2">
              {todayReminders.slice(0, 2).map(rem => (
                <div key={rem.id} style={{ background: '#f8fafc', padding: '20px', borderRadius: '16px', border: '2px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>{rem.title}</span>
                      <span className="badge badge-pending">{rem.time}</span>
                    </div>
                    <p style={{ marginTop: '8px', color: '#475569', fontSize: '1.05rem' }}>{rem.notes}</p>
                  </div>
                  <button className="btn btn-success" onClick={() => markReminderComplete(rem.id)}>
                    <CheckCircle2 size={22} /> Mark Completed
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 2. MEDICATION HIGHLIGHT */}
        <section className="card" style={{ borderColor: '#38bdf8' }}>
          <div className="card-header">
            <h2 className="card-title">
              <Pill style={{ color: '#0d9488' }} /> Next Medication
            </h2>
            <button className="btn btn-secondary" onClick={() => setPatientTab('medication')}>
              Medication Schedule <ArrowRight size={18} />
            </button>
          </div>

          {nextMedication ? (
            <div style={{ background: nextMedication.status === 'taken' ? '#f0fdf4' : '#fff7ed', padding: '24px', borderRadius: '18px', border: '2px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a' }}>{nextMedication.name}</div>
                <div style={{ fontSize: '1.15rem', color: '#0284c7', fontWeight: '700', marginTop: '4px' }}>
                  Dosage: {nextMedication.dosage} | Scheduled: {nextMedication.time}
                </div>
                <div style={{ color: '#475569', marginTop: '8px', fontSize: '1.05rem' }}>
                  Instructions: {nextMedication.instructions}
                </div>
              </div>

              {nextMedication.status === 'taken' ? (
                <div className="badge badge-taken" style={{ fontSize: '1.1rem', padding: '10px 20px' }}>
                  <CheckCircle2 size={22} /> Taken at {nextMedication.takenAt}
                </div>
              ) : (
                <button className="btn btn-primary btn-lg" onClick={() => markMedicationTaken(nextMedication.id)}>
                  <CheckCircle2 size={24} /> Take Medicine Now
                </button>
              )}
            </div>
          ) : (
            <div>No medications scheduled.</div>
          )}
        </section>

        {/* 3. UPCOMING APPOINTMENTS */}
        <section className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Calendar style={{ color: '#0284c7' }} /> Upcoming Appointment
            </h2>
            <button className="btn btn-secondary" onClick={() => setPatientTab('appointments')}>
              All Appointments <ArrowRight size={18} />
            </button>
          </div>

          {nextAppointment && (
            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '16px', border: '2px solid #e2e8f0' }}>
              <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#0f172a' }}>{nextAppointment.title}</div>
              <div style={{ fontSize: '1.1rem', color: '#0369a1', fontWeight: '700', marginTop: '4px' }}>
                Doctor: {nextAppointment.doctor} | Date: {nextAppointment.date} at {nextAppointment.time}
              </div>
              <div style={{ color: '#475569', marginTop: '6px', fontSize: '1rem' }}>
                Location: {nextAppointment.location}
              </div>
            </div>
          )}
        </section>

        {/* 4. IMPORTANT MEMORIES & FAMILY HIGHLIGHT */}
        <section className="card">
          <div className="card-header">
            <h2 className="card-title">
              <BookOpen style={{ color: '#0284c7' }} /> Important Memories
            </h2>
            <button className="btn btn-secondary" onClick={() => setPatientTab('memories')}>
              Browse All Memories <ArrowRight size={18} />
            </button>
          </div>

          {sampleMemory && (
            <div style={{ display: 'flex', gap: '20px', background: '#f8fafc', padding: '20px', borderRadius: '16px', border: '2px solid #e2e8f0', flexWrap: 'wrap', alignItems: 'center' }}>
              <img 
                src={sampleMemory.photo} 
                alt={sampleMemory.personName}
                style={{ width: '110px', height: '110px', borderRadius: '16px', objectFit: 'cover' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '1.4rem', fontWeight: '800' }}>{sampleMemory.personName}</div>
                <span className="memory-relation" style={{ marginTop: '4px' }}>{sampleMemory.relationship}</span>
                <p style={{ marginTop: '8px', color: '#334155' }}>{sampleMemory.importantInfo}</p>
              </div>
            </div>
          )}
        </section>

        {/* 5. VOICE ASSISTANT & EXERCISE SHORTCUTS */}
        <div className="grid-2">
          <div className="card" style={{ background: 'linear-gradient(135deg, #e0f2fe, #f0f9ff)' }}>
            <h2 className="card-title" style={{ marginBottom: '12px' }}>
              <Volume2 style={{ color: '#0284c7' }} /> Voice Assistant
            </h2>
            <p style={{ color: '#334155', marginBottom: '16px' }}>
              Ask questions naturally using your voice! "What do I have today?" or "When is my medicine?"
            </p>
            <button className="btn btn-primary" onClick={() => setPatientTab('voice')}>
              Open Voice Assistant <ArrowRight size={18} />
            </button>
          </div>

          <div className="card" style={{ background: 'linear-gradient(135deg, #ccfbf1, #f0fdf4)' }}>
            <h2 className="card-title" style={{ marginBottom: '12px' }}>
              <Sparkles style={{ color: '#0d9488' }} /> Memory Exercises
            </h2>
            <p style={{ color: '#334155', marginBottom: '16px' }}>
              Keep your mind active and refreshed with simple Word Recall and Picture Matching games.
            </p>
            <button className="btn btn-primary" style={{ background: '#0d9488', borderColor: '#0f766e' }} onClick={() => setPatientTab('exercises')}>
              Play Memory Games <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* 6. EMERGENCY CONTACTS QUICK ACCESS */}
        <div className="card" style={{ background: '#fef2f2', borderColor: '#fca5a5' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2 className="card-title" style={{ color: '#991b1b' }}>
                <ShieldAlert size={28} /> Emergency Assistance
              </h2>
              <p style={{ color: '#7f1d1d', marginTop: '4px' }}>
                Need help or feel unwell? Press the red button to alert Caretaker Dr. Sarah immediately.
              </p>
            </div>
            <button className="btn btn-emergency btn-lg" onClick={() => triggerEmergencySOS()}>
              <PhoneCall size={24} /> CALL CARETAKER NOW
            </button>
          </div>
        </div>

      </div>

      {/* Patient Profile Photo Modal */}
      <ProfilePhotoModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        currentPhotoUrl={patient.avatar}
        onSavePhoto={(newUrl) => updatePatientPhoto(newUrl)}
        title="Change Patient Profile Photo"
      />
    </div>
  );
};
