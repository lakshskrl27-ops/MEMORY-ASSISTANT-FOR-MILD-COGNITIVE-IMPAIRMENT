import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, Plus, Trash2, Edit3, CheckCircle2 } from 'lucide-react';

export const ReminderManagementPage = () => {
  const { reminders, addReminder, updateReminder, deleteReminder } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    time: '09:00 AM',
    category: 'Routine',
    repeat: 'Daily',
    notes: ''
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (editingId) {
      updateReminder(editingId, formData);
      setEditingId(null);
    } else {
      addReminder(formData);
    }
    setIsAdding(false);
    setFormData({ title: '', time: '09:00 AM', category: 'Routine', repeat: 'Daily', notes: '' });
  };

  const startEdit = (rem) => {
    setEditingId(rem.id);
    setFormData({
      title: rem.title,
      time: rem.time,
      category: rem.category,
      repeat: rem.repeat,
      notes: rem.notes
    });
    setIsAdding(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Clock size={36} style={{ color: '#0284c7' }} /> Reminder Management
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem' }}>
            Create, update, and manage daily routine reminders for Eleanor Vance.
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => { setIsAdding(!isAdding); setEditingId(null); }}>
          <Plus size={20} /> {isAdding ? 'Cancel' : 'Create New Reminder'}
        </button>
      </div>

      {isAdding && (
        <form className="card" onSubmit={handleCreate} style={{ marginBottom: '28px', background: '#f8fafc' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '16px' }}>
            {editingId ? 'Edit Reminder' : 'Create New Patient Reminder'}
          </h2>

          <div className="form-group">
            <label className="form-label">Reminder Title</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. Morning Walk in Garden" 
              value={formData.title} 
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              required 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Time</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="09:00 AM" 
                value={formData.time} 
                onChange={e => setFormData({ ...formData, time: e.target.value })}
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                <option value="Health">Health</option>
                <option value="Cognitive">Cognitive</option>
                <option value="Social">Social</option>
                <option value="Routine">Routine</option>
                <option value="Memory">Memory</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Repeat</label>
              <select className="form-select" value={formData.repeat} onChange={e => setFormData({ ...formData, repeat: e.target.value })}>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Weekdays">Weekdays</option>
                <option value="One-time">One-time</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Instructions / Notes</label>
            <textarea className="form-textarea" rows={3} placeholder="Specific notes for the patient..." value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} />
          </div>

          <button type="submit" className="btn btn-success" style={{ width: '100%' }}>
            {editingId ? 'Update Reminder' : 'Save & Publish Reminder'}
          </button>
        </form>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {reminders.map(rem => (
          <div key={rem.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>{rem.title}</span>
                <span className={`badge badge-${rem.status}`}>{rem.status}</span>
              </div>
              <div style={{ color: '#0284c7', fontWeight: '700', marginTop: '4px' }}>
                Time: {rem.time} | Category: {rem.category} | Repeat: {rem.repeat}
              </div>
              <p style={{ color: '#475569', marginTop: '4px' }}>{rem.notes}</p>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary btn-icon-only" onClick={() => startEdit(rem)}>
                <Edit3 size={18} />
              </button>
              <button className="btn btn-secondary btn-icon-only" style={{ color: '#dc2626' }} onClick={() => deleteReminder(rem.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
