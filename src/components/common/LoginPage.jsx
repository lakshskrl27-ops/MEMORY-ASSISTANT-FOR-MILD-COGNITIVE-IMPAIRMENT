import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { authenticateCredentials, registerNewUser } from '../../services/authService';
import { 
  Brain, 
  LogIn, 
  UserPlus, 
  User, 
  HeartHandshake, 
  AlertCircle, 
  CheckCircle2, 
  Lock,
  Mail,
  ShieldCheck
} from 'lucide-react';

export const LoginPage = () => {
  const { loginUser, showToast, patient, caretaker } = useApp();
  const [isRegistering, setIsRegistering] = useState(false);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState('patient');

  // Error States
  const [fieldErrors, setFieldErrors] = useState({ email: '', password: '', name: '', role: '', general: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearErrors = () => {
    setFieldErrors({ email: '', password: '', name: '', role: '', general: '' });
  };

  useEffect(() => {
    const nextEmail = selectedRole === 'patient' ? patient?.email : caretaker?.email;
    if (nextEmail) {
      setEmail(nextEmail);
    }
  }, [selectedRole, patient?.email, caretaker?.email]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    clearErrors();
    setIsSubmitting(true);

    const result = authenticateCredentials(email, password, selectedRole);

    setIsSubmitting(false);

    if (!result.success) {
      if (result.field === 'email') {
        setFieldErrors(prev => ({ ...prev, email: result.message }));
      } else if (result.field === 'password') {
        setFieldErrors(prev => ({ ...prev, password: result.message }));
      } else if (result.field === 'role') {
        setFieldErrors(prev => ({ ...prev, role: result.message }));
      } else {
        setFieldErrors(prev => ({ ...prev, general: result.message }));
      }
      return;
    }

    // Success -> Authenticate session & redirect to dashboard
    loginUser(result.user);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    clearErrors();
    setIsSubmitting(true);

    const result = registerNewUser({
      name,
      email,
      password,
      role: selectedRole
    });

    setIsSubmitting(false);

    if (!result.success) {
      if (result.field === 'email') {
        setFieldErrors(prev => ({ ...prev, email: result.message }));
      } else if (result.field === 'password') {
        setFieldErrors(prev => ({ ...prev, password: result.message }));
      } else if (result.field === 'name') {
        setFieldErrors(prev => ({ ...prev, name: result.message }));
      } else {
        setFieldErrors(prev => ({ ...prev, general: result.message }));
      }
      return;
    }

    showToast("Account registered successfully! Logging you in...", "success");
    loginUser(result.user);
  };

  return (
    <div style={{
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '540px',
        width: '100%',
        background: '#ffffff',
        borderRadius: '24px',
        border: '2px solid #e2e8f0',
        padding: '36px 32px',
        boxShadow: '0 12px 32px rgba(15, 23, 42, 0.1)'
      }}>
        {/* App Title Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '64px',
            height: '64px',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, #0284c7, #0d9488)',
            color: 'white',
            marginBottom: '12px',
            boxShadow: '0 6px 16px rgba(2, 132, 199, 0.3)'
          }}>
            <Brain size={36} />
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            Memory Assistant for MCI
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.05rem', marginTop: '4px' }}>
            {isRegistering ? 'Create a new account' : 'Sign in to access your healthcare portal'}
          </p>
        </div>

        {/* Global Error Banner if any */}
        {fieldErrors.general && (
          <div style={{
            background: '#fef2f2',
            border: '1px solid #fca5a5',
            color: '#dc2626',
            padding: '12px 16px',
            borderRadius: '12px',
            fontSize: '0.95rem',
            fontWeight: '700',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <AlertCircle size={20} style={{ flexShrink: 0 }} />
            <span>{fieldErrors.general}</span>
          </div>
        )}

        {/* Login / Registration Form */}
        <form onSubmit={isRegistering ? handleRegisterSubmit : handleLoginSubmit}>
          {/* Role Selection */}
          <div className="form-group">
            <label className="form-label">Select Role</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <button
                type="button"
                className={`btn ${selectedRole === 'patient' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => { setSelectedRole('patient'); clearErrors(); }}
              >
                <User size={18} /> Patient View
              </button>
              <button
                type="button"
                className={`btn ${selectedRole === 'caretaker' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => { setSelectedRole('caretaker'); clearErrors(); }}
                style={{ background: selectedRole === 'caretaker' ? '#0d9488' : '', borderColor: selectedRole === 'caretaker' ? '#0f766e' : '' }}
              >
                <HeartHandshake size={18} /> Caretaker View
              </button>
            </div>
            {fieldErrors.role && (
              <div style={{ color: '#dc2626', fontSize: '0.85rem', fontWeight: '700', marginTop: '6px' }}>
                ⚠️ {fieldErrors.role}
              </div>
            )}
          </div>

          {isRegistering && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter full name"
                value={name}
                onChange={e => { setName(e.target.value); clearErrors(); }}
              />
              {fieldErrors.name && (
                <div style={{ color: '#dc2626', fontSize: '0.85rem', fontWeight: '700', marginTop: '6px' }}>
                  ⚠️ {fieldErrors.name}
                </div>
              )}
            </div>
          )}

          {/* Email Field */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="text"
                className="form-input"
                placeholder="e.g. eleanor@example.com"
                style={{ paddingLeft: '48px', borderColor: fieldErrors.email ? '#ef4444' : '' }}
                value={email}
                onChange={e => { setEmail(e.target.value); clearErrors(); }}
              />
            </div>
            {fieldErrors.email && (
              <div style={{ color: '#dc2626', fontSize: '0.85rem', fontWeight: '700', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertCircle size={14} /> {fieldErrors.email}
              </div>
            )}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                style={{ paddingLeft: '48px', borderColor: fieldErrors.password ? '#ef4444' : '' }}
                value={password}
                onChange={e => { setPassword(e.target.value); clearErrors(); }}
              />
            </div>
            {fieldErrors.password && (
              <div style={{ color: '#dc2626', fontSize: '0.85rem', fontWeight: '700', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertCircle size={14} /> {fieldErrors.password}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={isSubmitting}
            style={{
              width: '100%',
              marginTop: '8px',
              background: selectedRole === 'caretaker' ? '#0d9488' : '#0284c7'
            }}
          >
            {isRegistering ? (
              <><UserPlus size={22} /> Register & Sign In</>
            ) : (
              <><LogIn size={22} /> Sign In to Dashboard</>
            )}
          </button>
        </form>

        {/* Tab Toggle Footer */}
        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.95rem' }}>
          {isRegistering ? (
            <span>
              Already have a registered account?{' '}
              <a
                href="#login"
                style={{ color: '#0284c7', fontWeight: '800' }}
                onClick={e => { e.preventDefault(); setIsRegistering(false); clearErrors(); }}
              >
                Log In
              </a>
            </span>
          ) : (
            <span>
              Don't have an account yet?{' '}
              <a
                href="#register"
                style={{ color: '#0284c7', fontWeight: '800' }}
                onClick={e => { e.preventDefault(); setIsRegistering(true); clearErrors(); }}
              >
                Register New Account
              </a>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
