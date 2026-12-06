import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, User, HeartHandshake, LogIn, UserPlus, Sparkles } from 'lucide-react';

export const AuthModal = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, setRole, showToast, patient, caretaker } = useApp();
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('patient');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast("Please enter email and password.", "warning");
      return;
    }
    setRole(selectedRole);
    setIsAuthModalOpen(false);
    showToast(`Logged in successfully as ${selectedRole === 'patient' ? patient.name : caretaker.name}!`, "success");
  };

  const loginPreset = (roleType) => {
    setRole(roleType);
    setIsAuthModalOpen(false);
    showToast(`Logged in as ${roleType === 'patient' ? 'Patient (Eleanor Vance)' : 'Caretaker (Dr. Sarah Jenkins)'}`, "success");
  };

  return (
    <div className="modal-overlay" onClick={() => setIsAuthModalOpen(false)}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px' }}>
            {isRegistering ? <UserPlus style={{ color: '#0284c7' }} /> : <LogIn style={{ color: '#0284c7' }} />}
            {isRegistering ? 'Create New Account' : 'User Login'}
          </h2>
          <button 
            onClick={() => setIsAuthModalOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Quick Demo Login Presets */}
        <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '14px', border: '2px dashed #cbd5e1', marginBottom: '24px' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0284c7', textTransform: 'uppercase', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={16} /> Quick Demo Presets (Instant Switch)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <button className="btn btn-secondary" onClick={() => loginPreset('patient')} style={{ justifyContent: 'flex-start' }}>
              <User size={18} style={{ color: '#0284c7' }} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>Patient View</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Eleanor Vance</div>
              </div>
            </button>

            <button className="btn btn-secondary" onClick={() => loginPreset('caretaker')} style={{ justifyContent: 'flex-start' }}>
              <HeartHandshake size={18} style={{ color: '#0d9488' }} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>Caretaker View</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Dr. Sarah Jenkins</div>
              </div>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Account Role</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <button
                type="button"
                className={`btn ${selectedRole === 'patient' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setSelectedRole('patient')}
              >
                <User size={18} /> Patient
              </button>
              <button
                type="button"
                className={`btn ${selectedRole === 'caretaker' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setSelectedRole('caretaker')}
              >
                <HeartHandshake size={18} /> Caretaker
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="name@example.com" 
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="••••••••" 
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
            {isRegistering ? 'Register Account' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.95rem' }}>
          {isRegistering ? (
            <span>Already have an account? <a href="#login" style={{ color: '#0284c7', fontWeight: '700' }} onClick={(e) => { e.preventDefault(); setIsRegistering(false); }}>Log in</a></span>
          ) : (
            <span>Need a new account? <a href="#register" style={{ color: '#0284c7', fontWeight: '700' }} onClick={(e) => { e.preventDefault(); setIsRegistering(true); }}>Register now</a></span>
          )}
        </div>
      </div>
    </div>
  );
};
