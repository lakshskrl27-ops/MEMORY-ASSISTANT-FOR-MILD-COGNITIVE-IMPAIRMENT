import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  HeartHandshake, 
  UserCheck, 
  ShieldAlert, 
  LogOut, 
  User, 
  RotateCcw,
  Sparkles,
  Volume2,
  Calendar,
  Clock,
  Pill,
  BookOpen,
  Brain,
  TrendingUp,
  PhoneCall,
  MessageSquare,
  Users,
  Bell,
  CheckCircle2,
  FileText,
  Camera
} from 'lucide-react';
import { ProfilePhotoModal } from './ProfilePhotoModal';

export const Header = () => {
  const { 
    isAuthenticated,
    logoutUser,
    role, setRole, 
    patientTab, setPatientTab, 
    caretakerTab, setCaretakerTab,
    fontScale, setFontScale,
    setIsAuthModalOpen,
    patient, updatePatientPhoto,
    caretaker, updateCaretakerPhoto,
    triggerEmergencySOS,
    resetDemoData,
    alerts
  } = useApp();

  const [isHeaderPhotoModalOpen, setIsHeaderPhotoModalOpen] = useState(false);

  const unreadAlertsCount = alerts.filter(a => !a.resolved).length;

  return (
    <header className="header-bar">
      <div className="header-content">
        {/* Logo Title */}
        <div className="logo-area" onClick={() => role === 'patient' ? setPatientTab('dashboard') : setCaretakerTab('dashboard')}>
          <div className="logo-icon-bg">
            <Brain size={28} />
          </div>
          <div>
            <div className="logo-title">Memory Assistant</div>
            <div className="logo-subtitle">Mild Cognitive Impairment Support</div>
          </div>
        </div>

        {/* Right Side Header Controls */}
        <div className="header-actions">
          {/* Text Size Scale Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#f1f5f9', padding: '4px 8px', borderRadius: '12px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', marginRight: '4px' }}>Text:</span>
            <button 
              onClick={() => setFontScale(1)}
              style={{
                padding: '4px 8px',
                fontWeight: fontScale === 1 ? '800' : '600',
                background: fontScale === 1 ? '#ffffff' : 'transparent',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
              title="Standard Font Size"
            >
              A
            </button>
            <button 
              onClick={() => setFontScale(1.15)}
              style={{
                padding: '4px 8px',
                fontWeight: fontScale === 1.15 ? '800' : '600',
                background: fontScale === 1.15 ? '#ffffff' : 'transparent',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
              title="Large Font Size"
            >
              A+
            </button>
            <button 
              onClick={() => setFontScale(1.3)}
              style={{
                padding: '4px 8px',
                fontWeight: fontScale === 1.3 ? '800' : '600',
                background: fontScale === 1.3 ? '#ffffff' : 'transparent',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '1.15rem'
              }}
              title="Extra Large Font Size"
            >
              A++
            </button>
          </div>

          {/* Quick Role Switcher Toggle */}
          <div className="role-switcher">
            <button 
              className={`role-btn ${role === 'patient' ? 'active' : ''}`}
              onClick={() => setRole('patient')}
            >
              <User size={18} />
              <span>Patient View</span>
            </button>
            <button 
              className={`role-btn ${role === 'caretaker' ? 'active' : ''}`}
              onClick={() => setRole('caretaker')}
            >
              <HeartHandshake size={18} />
              <span>Caretaker View</span>
              {unreadAlertsCount > 0 && (
                <span style={{
                  background: '#ef4444',
                  color: 'white',
                  borderRadius: '10px',
                  padding: '2px 6px',
                  fontSize: '0.75rem',
                  fontWeight: '800'
                }}>
                  {unreadAlertsCount}
                </span>
              )}
            </button>
          </div>

          {/* Emergency SOS Button for Patient */}
          {role === 'patient' && (
            <button className="btn btn-emergency" onClick={() => triggerEmergencySOS()}>
              <ShieldAlert size={20} />
              <span>EMERGENCY SOS</span>
            </button>
          )}

          {/* Account Login / Profile Photo Badge & Logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div 
              onClick={() => setIsHeaderPhotoModalOpen(true)}
              style={{ position: 'relative', cursor: 'pointer' }}
              title={`Click to Change ${role === 'patient' ? patient.name : caretaker.name}'s Profile Photo`}
            >
              <img 
                src={(role === 'patient' ? patient.avatar : caretaker.avatar) || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"}
                alt="Profile Avatar"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"; }}
                style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #0284c7' }}
              />
              <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', background: '#0284c7', color: 'white', borderRadius: '50%', padding: '2px', display: 'flex' }}>
                <Camera size={10} />
              </div>
            </div>

            {isAuthenticated ? (
              <button className="btn btn-secondary" onClick={logoutUser} title="Sign out of your session">
                <LogOut size={18} style={{ color: '#dc2626' }} />
                <span>Log Out</span>
              </button>
            ) : (
              <button className="btn btn-secondary" onClick={() => setIsAuthModalOpen(true)}>
                <UserCheck size={18} />
                <span>Sign In</span>
              </button>
            )}
          </div>
          
          <button 
            className="btn btn-secondary" 
            onClick={resetDemoData} 
            title="Reset Data to Demo Defaults"
            style={{ padding: '12px' }}
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Sub Navigation Bar for Patient Role */}
      {role === 'patient' && (
        <nav className="patient-nav">
          <div className="patient-nav-inner">
            <button 
              className={`nav-item ${patientTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setPatientTab('dashboard')}
            >
              <Brain size={20} /> Dashboard
            </button>
            <button 
              className={`nav-item ${patientTab === 'profile' ? 'active' : ''}`}
              onClick={() => setPatientTab('profile')}
            >
              <User size={20} /> My Profile
            </button>
            <button 
              className={`nav-item ${patientTab === 'reminders' ? 'active' : ''}`}
              onClick={() => setPatientTab('reminders')}
            >
              <Clock size={20} /> Reminders
            </button>
            <button 
              className={`nav-item ${patientTab === 'medication' ? 'active' : ''}`}
              onClick={() => setPatientTab('medication')}
            >
              <Pill size={20} /> Medications
            </button>
            <button 
              className={`nav-item ${patientTab === 'appointments' ? 'active' : ''}`}
              onClick={() => setPatientTab('appointments')}
            >
              <Calendar size={20} /> Appointments
            </button>
            <button 
              className={`nav-item ${patientTab === 'memories' ? 'active' : ''}`}
              onClick={() => setPatientTab('memories')}
            >
              <BookOpen size={20} /> Memories
            </button>
            <button 
              className={`nav-item ${patientTab === 'voice' ? 'active' : ''}`}
              onClick={() => setPatientTab('voice')}
            >
              <Volume2 size={20} /> Voice Assistant
            </button>
            <button 
              className={`nav-item ${patientTab === 'exercises' ? 'active' : ''}`}
              onClick={() => setPatientTab('exercises')}
            >
              <Sparkles size={20} /> Memory Exercises
            </button>
            <button 
              className={`nav-item ${patientTab === 'progress' ? 'active' : ''}`}
              onClick={() => setPatientTab('progress')}
            >
              <TrendingUp size={20} /> My Progress
            </button>
            <button 
              className={`nav-item ${patientTab === 'emergency' ? 'active' : ''}`}
              onClick={() => setPatientTab('emergency')}
              style={{ color: patientTab === 'emergency' ? 'white' : '#dc2626' }}
            >
              <PhoneCall size={20} /> Emergency
            </button>
          </div>
        </nav>
      )}

      {/* Sub Navigation Bar for Caretaker Role */}
      {role === 'caretaker' && (
        <nav className="caretaker-nav">
          <div className="caretaker-nav-inner">
            <button 
              className={`ct-nav-item ${caretakerTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('dashboard')}
            >
              <Brain size={18} /> Dashboard
            </button>
            <button 
              className={`ct-nav-item ${caretakerTab === 'patient-management' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('patient-management')}
            >
              <Users size={18} /> Patient Profile
            </button>
            <button 
              className={`ct-nav-item ${caretakerTab === 'reminders' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('reminders')}
            >
              <Clock size={18} /> Reminders
            </button>
            <button 
              className={`ct-nav-item ${caretakerTab === 'medications' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('medications')}
            >
              <Pill size={18} /> Medications
            </button>
            <button 
              className={`ct-nav-item ${caretakerTab === 'appointments' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('appointments')}
            >
              <Calendar size={18} /> Appointments
            </button>
            <button 
              className={`ct-nav-item ${caretakerTab === 'memories' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('memories')}
            >
              <BookOpen size={18} /> Memory Cards
            </button>
            <button 
              className={`ct-nav-item ${caretakerTab === 'alerts' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('alerts')}
            >
              <Bell size={18} /> Alerts {unreadAlertsCount > 0 && `(${unreadAlertsCount})`}
            </button>
            <button 
              className={`ct-nav-item ${caretakerTab === 'progress' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('progress')}
            >
              <TrendingUp size={18} /> Progress & Analytics
            </button>
            <button 
              className={`ct-nav-item ${caretakerTab === 'messages' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('messages')}
            >
              <MessageSquare size={18} /> Messages
            </button>
            <button 
              className={`ct-nav-item ${caretakerTab === 'emergency-contacts' ? 'active' : ''}`}
              onClick={() => setCaretakerTab('emergency-contacts')}
            >
              <PhoneCall size={18} /> Emergency Contacts
            </button>
          </div>
        </nav>
      )}

      {/* Header Profile Photo Modal */}
      <ProfilePhotoModal
        isOpen={isHeaderPhotoModalOpen}
        onClose={() => setIsHeaderPhotoModalOpen(false)}
        currentPhotoUrl={role === 'patient' ? patient.avatar : caretaker.avatar}
        onSavePhoto={(newUrl) => {
          if (role === 'patient') {
            updatePatientPhoto(newUrl);
          } else {
            updateCaretakerPhoto(newUrl);
          }
        }}
        title={`Change ${role === 'patient' ? patient.name : caretaker.name}'s Profile Photo`}
      />
    </header>
  );
};
