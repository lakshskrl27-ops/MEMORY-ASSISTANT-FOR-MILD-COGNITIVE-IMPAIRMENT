import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BookOpen, Plus, Trash2, Edit3, Image } from 'lucide-react';

export const MemoryManagementPage = () => {
  const { memories, addMemory, updateMemory, deleteMemory } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    personName: '',
    relationship: '',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    importantInfo: '',
    favoriteMemory: '',
    tags: ['Family']
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      updateMemory(editingId, formData);
      setEditingId(null);
    } else {
      addMemory(formData);
    }
    setIsAdding(false);
    setFormData({ personName: '', relationship: '', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80', importantInfo: '', favoriteMemory: '', tags: ['Family'] });
  };

  const startEdit = (mem) => {
    setEditingId(mem.id);
    setFormData({
      personName: mem.personName,
      relationship: mem.relationship,
      photo: mem.photo,
      importantInfo: mem.importantInfo,
      favoriteMemory: mem.favoriteMemory || '',
      tags: mem.tags || ['Family']
    });
    setIsAdding(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BookOpen size={36} style={{ color: '#0284c7' }} /> Memory Cards Manager
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem' }}>
            Add and manage family photo cards, relationship notes, and key facts.
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => { setIsAdding(!isAdding); setEditingId(null); }}>
          <Plus size={20} /> {isAdding ? 'Cancel' : 'Add New Memory Card'}
        </button>
      </div>

      {isAdding && (
        <form className="card" onSubmit={handleSave} style={{ marginBottom: '28px', background: '#f8fafc' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '16px' }}>
            {editingId ? 'Edit Memory Card' : 'Add New Memory Card'}
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Person / Place Name</label>
              <input type="text" className="form-input" placeholder="e.g. Maya Vance" value={formData.personName} onChange={e => setFormData({ ...formData, personName: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Relationship / Role</label>
              <input type="text" className="form-input" placeholder="e.g. Granddaughter (Age 12)" value={formData.relationship} onChange={e => setFormData({ ...formData, relationship: e.target.value })} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Photo Image URL</label>
            <input type="text" className="form-input" placeholder="https://images.unsplash.com/..." value={formData.photo} onChange={e => setFormData({ ...formData, photo: e.target.value })} required />
          </div>

          <div className="form-group">
            <label className="form-label">Key Bio & Details to Remember</label>
            <textarea className="form-textarea" rows={3} placeholder="Maya loves painting watercolors and visits every Sunday..." value={formData.importantInfo} onChange={e => setFormData({ ...formData, importantInfo: e.target.value })} required />
          </div>

          <div className="form-group">
            <label className="form-label">Favorite Shared Memory Note</label>
            <input type="text" className="form-input" placeholder="e.g. Baking blueberry pies together in summer 2024" value={formData.favoriteMemory} onChange={e => setFormData({ ...formData, favoriteMemory: e.target.value })} />
          </div>

          <button type="submit" className="btn btn-success" style={{ width: '100%' }}>
            {editingId ? 'Update Memory Card' : 'Save Memory Card'}
          </button>
        </form>
      )}

      <div className="grid-2">
        {memories.map(mem => (
          <div key={mem.id} className="card" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <img src={mem.photo} alt={mem.personName} style={{ width: '90px', height: '90px', borderRadius: '16px', objectFit: 'cover' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '1.25rem', fontWeight: '800' }}>{mem.personName}</div>
              <span className="memory-relation" style={{ marginTop: '2px' }}>{mem.relationship}</span>
              <p style={{ fontSize: '0.95rem', color: '#475569', marginTop: '4px' }}>{mem.importantInfo.slice(0, 80)}...</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <button className="btn btn-secondary btn-icon-only" onClick={() => startEdit(mem)}>
                <Edit3 size={18} />
              </button>
              <button className="btn btn-secondary btn-icon-only" style={{ color: '#dc2626' }} onClick={() => deleteMemory(mem.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
