import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Edit3, Save, Camera, CheckCircle2, ShieldAlert, Heart, Phone, MapPin, Activity } from 'lucide-react';
import { ProfilePhotoModal } from '../common/ProfilePhotoModal';

export const PatientProfilePage = () => {
  const { patient, setPatient, updatePatientPhoto, showToast } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [formData, setFormData] = useState({ ...patient });

  useEffect(() => {
    setFormData({ ...patient });
  }, [patient, isEditing]);

  const handleSave = (e) => {
    e.preventDefault();
    setPatient(formData);
    setIsEditing(false);
    showToast("Profile data updated successfully!", "success");
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <User size={36} style={{ color: '#0284c7' }} /> My Personal Profile
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem' }}>
            View and update your personal information, emergency contacts, and photo.
          </p>
        </div>

        <button 
          className="btn btn-primary"
          onClick={() => setIsEditing(!isEditing)}
          style={{ background: isEditing ? '#64748b' : '#0284c7' }}
        >
          {isEditing ? 'Cancel Editing' : <><Edit3 size={20} /> Edit Profile Data</>}
        </button>
      </div>

      {!isEditing ? (
        /* Read-Only Profile Card */
        <div className="card">
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src={patient.avatar || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"} 
                alt={patient.name} 
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"; }}
                style={{ width: '130px', height: '130px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #0284c7', boxShadow: '0 6px 16px rgba(0,0,0,0.1)' }}
              />
              <button
                className="btn btn-secondary"
                onClick={() => setIsPhotoModalOpen(true)}
                title="Change Photo"
                style={{
                  position: 'absolute',
                  bottom: '0',
                  right: '-6px',
                  padding: '6px 12px',
                  minHeight: '36px',
                  fontSize: '0.8rem',
                  borderRadius: '20px',
                  background: '#ffffff',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                  border: '2px solid #0284c7',
                  color: '#0284c7',
                  fontWeight: '800'
                }}
              >
                <Camera size={14} /> Change Photo
              </button>
            </div>

            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>{patient.name}</h2>
              <div style={{ fontSize: '1.2rem', color: '#0284c7', fontWeight: '700', marginTop: '4px' }}>
                Age: {patient.age} | Blood Group: {patient.bloodGroup}
              </div>
              <div style={{ color: '#475569', marginTop: '6px', fontSize: '1.1rem' }}>
                <strong>Diagnosis:</strong> {patient.diagnosis} ({patient.stage})
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '1.1rem' }}>
            <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '14px', border: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Heart size={22} style={{ color: '#0d9488' }} />
              <div>
                <strong style={{ color: '#0f172a' }}>Primary Caretaker:</strong> {patient.caretakerName}
              </div>
            </div>

            <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '14px', border: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Phone size={22} style={{ color: '#0284c7' }} />
              <div>
                <strong style={{ color: '#0f172a' }}>Doctor Contact:</strong> {patient.doctorContact}
              </div>
            </div>

            <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '14px', border: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <MapPin size={22} style={{ color: '#ea580c' }} />
              <div>
                <strong style={{ color: '#0f172a' }}>Residential Address:</strong> {patient.address}
              </div>
            </div>

            <div style={{ background: '#fee2e2', padding: '18px', borderRadius: '14px', border: '1px solid #fca5a5', color: '#991b1b', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShieldAlert size={22} />
              <div>
                <strong>Known Allergies:</strong> {patient.allergies}
              </div>
            </div>

            <div style={{ background: '#f0f9ff', padding: '18px', borderRadius: '14px', border: '1px solid #7dd3fc', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <Activity size={22} style={{ color: '#0284c7', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ color: '#0369a1' }}>Caregiver Clinical Notes:</strong> {patient.notes}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Full Editable Profile Form */
        <form className="card" onSubmit={handleSave} style={{ background: '#f8fafc' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '20px', color: '#0284c7' }}>
            Edit Profile Information
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.name || ''} 
                onChange={e => setFormData({ ...formData, name: e.target.value })} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                value={formData.email || ''} 
                onChange={e => setFormData({ ...formData, email: e.target.value })} 
                required 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Age</label>
              <input 
                type="number" 
                className="form-input" 
                value={formData.age || ''} 
                onChange={e => setFormData({ ...formData, age: e.target.value })} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                value={formData.email || ''} 
                onChange={e => setFormData({ ...formData, email: e.target.value })} 
                required 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Blood Group</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.bloodGroup || ''} 
                onChange={e => setFormData({ ...formData, bloodGroup: e.target.value })} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Primary Caretaker Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.caretakerName || ''} 
                onChange={e => setFormData({ ...formData, caretakerName: e.target.value })} 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Diagnosis</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.diagnosis || ''} 
                onChange={e => setFormData({ ...formData, diagnosis: e.target.value })} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Diagnosis Stage</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.stage || ''} 
                onChange={e => setFormData({ ...formData, stage: e.target.value })} 
                required 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Doctor Phone Contact</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.doctorContact || ''} 
                onChange={e => setFormData({ ...formData, doctorContact: e.target.value })} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Residential Address</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.address || ''} 
                onChange={e => setFormData({ ...formData, address: e.target.value })} 
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Profile Photo URL</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                className="form-input" 
                value={formData.avatar || ''} 
                onChange={e => setFormData({ ...formData, avatar: e.target.value })} 
                placeholder="https://..." 
              />
              <button type="button" className="btn btn-secondary" onClick={() => setIsPhotoModalOpen(true)} style={{ flexShrink: 0 }}>
                <Camera size={18} /> Change Photo
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Known Allergies</label>
            <input 
              type="text" 
              className="form-input" 
              value={formData.allergies || ''} 
              onChange={e => setFormData({ ...formData, allergies: e.target.value })} 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Clinical / Caregiver Notes</label>
            <textarea 
              className="form-textarea" 
              rows={4} 
              value={formData.notes || ''} 
              onChange={e => setFormData({ ...formData, notes: e.target.value })} 
            />
          </div>

          <button type="submit" className="btn btn-success btn-lg" style={{ width: '100%', marginTop: '8px' }}>
            <Save size={22} /> Save Profile Changes
          </button>
        </form>
      )}

      {/* Photo Update Modal */}
      <ProfilePhotoModal 
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        currentPhotoUrl={patient.avatar}
        onSavePhoto={(newUrl) => {
          updatePatientPhoto(newUrl);
          setFormData(prev => ({ ...prev, avatar: newUrl }));
        }}
        title="Change Patient Profile Photo"
      />
    </div>
  );
};
