import React from 'react';
import { useApp } from '../../context/AppContext';
import { PhoneCall, ShieldAlert, HeartHandshake, Phone, AlertTriangle } from 'lucide-react';

export const PatientEmergencyPage = () => {
  const { emergencyContacts, triggerEmergencySOS } = useApp();

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.4rem', fontWeight: '800', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
          <ShieldAlert size={44} /> Emergency Assistance
        </h1>
        <p style={{ color: '#475569', fontSize: '1.2rem', marginTop: '6px' }}>
          If you feel unwell, disoriented, or need immediate help, tap any button below to connect instantly.
        </p>
      </div>

      {/* Main SOS Buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        <button 
          className="btn btn-emergency" 
          onClick={() => triggerEmergencySOS("Primary Caretaker Dr. Sarah")}
          style={{ height: '140px', fontSize: '1.4rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}
        >
          <HeartHandshake size={44} />
          <span>CALL CARETAKER NOW</span>
        </button>

        <button 
          className="btn btn-emergency" 
          onClick={() => triggerEmergencySOS("Emergency Ambulance 911")}
          style={{ height: '140px', fontSize: '1.4rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '10px', background: 'linear-gradient(135deg, #b91c1c, #991b1b)' }}
        >
          <PhoneCall size={44} />
          <span>CALL EMERGENCY (911)</span>
        </button>
      </div>

      {/* Contact List */}
      <div className="card">
        <h2 className="card-title" style={{ marginBottom: '20px' }}>
          <Phone style={{ color: '#0284c7' }} /> Saved Emergency Contacts
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {emergencyContacts.map(contact => (
            <div key={contact.id} style={{ background: '#f8fafc', padding: '20px', borderRadius: '16px', border: '2px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: '800', color: '#0f172a' }}>{contact.name}</div>
                <div style={{ fontSize: '1.05rem', color: '#0284c7', fontWeight: '700' }}>{contact.relationship}</div>
                <div style={{ color: '#475569', fontSize: '1.1rem', marginTop: '4px' }}>Phone: <strong>{contact.phone}</strong></div>
              </div>

              <button 
                className="btn btn-primary btn-lg" 
                onClick={() => triggerEmergencySOS(contact.name)}
                style={{ minHeight: '52px' }}
              >
                <PhoneCall size={22} /> Call Contact
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
