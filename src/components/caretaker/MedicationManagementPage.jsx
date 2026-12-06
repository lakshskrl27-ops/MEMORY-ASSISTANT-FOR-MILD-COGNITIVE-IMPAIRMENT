import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Pill, Plus, Trash2, Edit3, ShieldCheck } from 'lucide-react';

export const MedicationManagementPage = () => {
  const { medications, addMedication, updateMedication, deleteMedication } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    dosage: '1 Tablet',
    time: '08:00 AM',
    frequency: 'Once Daily',
    instructions: '',
    startDate: '2026-08-01',
    endDate: '2026-12-31'
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      updateMedication(editingId, formData);
      setEditingId(null);
    } else {
      addMedication(formData);
    }
    setIsAdding(false);
    setFormData({ name: '', dosage: '1 Tablet', time: '08:00 AM', frequency: 'Once Daily', instructions: '', startDate: '2026-08-01', endDate: '2026-12-31' });
  };

  const startEdit = (med) => {
    setEditingId(med.id);
    setFormData({
      name: med.name,
      dosage: med.dosage,
      time: med.time,
      frequency: med.frequency,
      instructions: med.instructions,
      startDate: med.startDate || '2026-08-01',
      endDate: med.endDate || '2026-12-31'
    });
    setIsAdding(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Pill size={36} style={{ color: '#0d9488' }} /> Medication Schedule Builder
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem' }}>
            Manage prescribed medicines, dosage timings, and patient instructions.
          </p>
        </div>

        <button className="btn btn-primary" style={{ background: '#0d9488' }} onClick={() => { setIsAdding(!isAdding); setEditingId(null); }}>
          <Plus size={20} /> {isAdding ? 'Cancel' : 'Add New Prescription'}
        </button>
      </div>

      {isAdding && (
        <form className="card" onSubmit={handleSave} style={{ marginBottom: '28px', background: '#f0fdf4' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '16px' }}>
            {editingId ? 'Edit Prescription' : 'Add New Prescription'}
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Medicine Name</label>
              <input type="text" className="form-input" placeholder="e.g. Donepezil (Aricept)" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Dosage</label>
              <input type="text" className="form-input" placeholder="e.g. 10 mg - 1 Tablet" value={formData.dosage} onChange={e => setFormData({ ...formData, dosage: e.target.value })} required />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Scheduled Time</label>
              <input type="text" className="form-input" placeholder="08:00 AM" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Frequency</label>
              <input type="text" className="form-input" placeholder="Once Daily (Morning)" value={formData.frequency} onChange={e => setFormData({ ...formData, frequency: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input type="date" className="form-input" value={formData.startDate} onChange={e => setFormData({ ...formData, startDate: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Special Instructions</label>
            <textarea className="form-textarea" rows={2} placeholder="Take with breakfast and water..." value={formData.instructions} onChange={e => setFormData({ ...formData, instructions: e.target.value })} />
          </div>

          <button type="submit" className="btn btn-success" style={{ width: '100%' }}>
            {editingId ? 'Update Prescription' : 'Save Prescription'}
          </button>
        </form>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {medications.map(med => (
          <div key={med.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.3rem', fontWeight: '800' }}>{med.name}</span>
                <span className={`badge badge-${med.status}`}>{med.status}</span>
              </div>
              <div style={{ color: '#0d9488', fontWeight: '700', marginTop: '4px' }}>
                Dosage: {med.dosage} | Scheduled Time: {med.time} ({med.frequency})
              </div>
              <div style={{ color: '#475569', marginTop: '4px' }}>Instructions: {med.instructions}</div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary btn-icon-only" onClick={() => startEdit(med)}>
                <Edit3 size={18} />
              </button>
              <button className="btn btn-secondary btn-icon-only" style={{ color: '#dc2626' }} onClick={() => deleteMedication(med.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
