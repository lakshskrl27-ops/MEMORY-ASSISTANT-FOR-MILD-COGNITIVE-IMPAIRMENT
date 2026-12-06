import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Plus, Trash2, Edit3, MapPin, User } from 'lucide-react';

export const AppointmentManagementPage = () => {
  const { appointments, addAppointment, updateAppointment, deleteAppointment } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    doctor: '',
    date: '2026-08-25',
    time: '10:00 AM',
    location: '',
    notes: '',
    category: 'Medical Checkup'
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      updateAppointment(editingId, formData);
      setEditingId(null);
    } else {
      addAppointment(formData);
    }
    setIsAdding(false);
    setFormData({ title: '', doctor: '', date: '2026-08-25', time: '10:00 AM', location: '', notes: '', category: 'Medical Checkup' });
  };

  const startEdit = (apt) => {
    setEditingId(apt.id);
    setFormData({
      title: apt.title,
      doctor: apt.doctor,
      date: apt.date,
      time: apt.time,
      location: apt.location,
      notes: apt.notes,
      category: apt.category || 'Medical Checkup'
    });
    setIsAdding(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Calendar size={36} style={{ color: '#0284c7' }} /> Appointment Scheduler
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem' }}>
            Schedule and manage doctor checkups, therapy visits, and exams.
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => { setIsAdding(!isAdding); setEditingId(null); }}>
          <Plus size={20} /> {isAdding ? 'Cancel' : 'Schedule Appointment'}
        </button>
      </div>

      {isAdding && (
        <form className="card" onSubmit={handleSave} style={{ marginBottom: '28px', background: '#f0f9ff' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '16px' }}>
            {editingId ? 'Edit Appointment' : 'Schedule New Appointment'}
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Appointment Title</label>
              <input type="text" className="form-input" placeholder="e.g. Neurology Routine Follow-up" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Doctor / Specialist Name</label>
              <input type="text" className="form-input" placeholder="e.g. Dr. Robert Vance" value={formData.doctor} onChange={e => setFormData({ ...formData, doctor: e.target.value })} required />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" className="form-input" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Time</label>
              <input type="text" className="form-input" placeholder="10:30 AM" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                <option value="Medical Checkup">Medical Checkup</option>
                <option value="Vision Care">Vision Care</option>
                <option value="Therapy">Therapy</option>
                <option value="Family Visit">Family Visit</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Clinic / Hospital Location</label>
            <input type="text" className="form-input" placeholder="e.g. City General Medical Center Suite 402" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required />
          </div>

          <div className="form-group">
            <label className="form-label">Notes for Patient</label>
            <textarea className="form-textarea" rows={2} placeholder="Bring prescription documents..." value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} />
          </div>

          <button type="submit" className="btn btn-success" style={{ width: '100%' }}>
            {editingId ? 'Update Appointment' : 'Save Appointment'}
          </button>
        </form>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {appointments.map(apt => (
          <div key={apt.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: '800' }}>{apt.title}</div>
              <div style={{ color: '#0284c7', fontWeight: '700', marginTop: '4px' }}>
                {apt.date} at {apt.time} | Doctor: {apt.doctor}
              </div>
              <div style={{ color: '#475569', marginTop: '4px' }}>Location: {apt.location}</div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary btn-icon-only" onClick={() => startEdit(apt)}>
                <Edit3 size={18} />
              </button>
              <button className="btn btn-secondary btn-icon-only" style={{ color: '#dc2626' }} onClick={() => deleteAppointment(apt.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
