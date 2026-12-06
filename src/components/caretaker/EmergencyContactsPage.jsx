import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PhoneCall, Plus, Trash2, Edit3, ShieldAlert } from 'lucide-react';

export const EmergencyContactsPage = () => {
  const { emergencyContacts, addEmergencyContact, updateEmergencyContact, deleteEmergencyContact } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    relationship: '',
    phone: '',
    alternatePhone: '',
    email: '',
    isPrimary: false
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      updateEmergencyContact(editingId, formData);
      setEditingId(null);
    } else {
      addEmergencyContact(formData);
    }
    setIsAdding(false);
    setFormData({ name: '', relationship: '', phone: '', alternatePhone: '', email: '', isPrimary: false });
  };

  const startEdit = (c) => {
    setEditingId(c.id);
    setFormData({
      name: c.name,
      relationship: c.relationship,
      phone: c.phone,
      alternatePhone: c.alternatePhone || '',
      email: c.email || '',
      isPrimary: !!c.isPrimary
    });
    setIsAdding(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <PhoneCall size={36} style={{ color: '#dc2626' }} /> Emergency Contacts Setup
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem' }}>
            Configure emergency dispatch phone numbers, doctor lines, and family contacts.
          </p>
        </div>

        <button className="btn btn-primary" style={{ background: '#dc2626' }} onClick={() => { setIsAdding(!isAdding); setEditingId(null); }}>
          <Plus size={20} /> {isAdding ? 'Cancel' : 'Add Emergency Contact'}
        </button>
      </div>

      {isAdding && (
        <form className="card" onSubmit={handleSave} style={{ marginBottom: '28px', background: '#fef2f2' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '16px' }}>
            {editingId ? 'Edit Emergency Contact' : 'Add Emergency Contact'}
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Full Name / Organization</label>
              <input type="text" className="form-input" placeholder="e.g. Dr. Sarah Jenkins" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Relationship / Role</label>
              <input type="text" className="form-input" placeholder="e.g. Primary Caregiver" value={formData.relationship} onChange={e => setFormData({ ...formData, relationship: e.target.value })} required />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Primary Phone</label>
              <input type="text" className="form-input" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Alternate Phone</label>
              <input type="text" className="form-input" placeholder="+1 (555) 999-9999" value={formData.alternatePhone} onChange={e => setFormData({ ...formData, alternatePhone: e.target.value })} />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-input" placeholder="contact@health.org" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
            </div>
          </div>

          <button type="submit" className="btn btn-success" style={{ width: '100%' }}>
            {editingId ? 'Update Contact' : 'Save Emergency Contact'}
          </button>
        </form>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {emergencyContacts.map(contact => (
          <div key={contact.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: '800' }}>{contact.name}</div>
              <div style={{ color: '#dc2626', fontWeight: '700', marginTop: '4px' }}>
                {contact.relationship} | Phone: {contact.phone}
              </div>
              {contact.email && <div style={{ color: '#475569', fontSize: '0.95rem' }}>Email: {contact.email}</div>}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary btn-icon-only" onClick={() => startEdit(contact)}>
                <Edit3 size={18} />
              </button>
              <button className="btn btn-secondary btn-icon-only" style={{ color: '#dc2626' }} onClick={() => deleteEmergencyContact(contact.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
