import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BookOpen, Search, Volume2, Heart, Tag, Sparkles } from 'lucide-react';

export const ImportantMemoriesPage = () => {
  const { memories, speakText } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMemories = memories.filter(mem => 
    mem.personName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mem.relationship.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mem.importantInfo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BookOpen size={36} style={{ color: '#0284c7' }} /> Important Memories
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem' }}>
            Photos and key information about your loved ones, pets, and meaningful places.
          </p>
        </div>

        {/* Search Bar */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '380px' }}>
          <Search size={22} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
          <input 
            type="text"
            className="form-input"
            placeholder="Search family, pets, or places..."
            style={{ paddingLeft: '50px' }}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid-2">
        {filteredMemories.map(mem => (
          <div key={mem.id} className="memory-card">
            <img src={mem.photo} alt={mem.personName} className="memory-photo" />
            <div className="memory-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h2 className="memory-name">{mem.personName}</h2>
                  <span className="memory-relation">{mem.relationship}</span>
                </div>
                <button 
                  className="btn btn-secondary btn-icon-only"
                  onClick={() => speakText(`${mem.personName}. ${mem.relationship}. ${mem.importantInfo}`)}
                  title="Listen to story"
                >
                  <Volume2 size={20} />
                </button>
              </div>

              <p className="memory-text">{mem.importantInfo}</p>

              {mem.favoriteMemory && (
                <div style={{ background: '#fff7ed', padding: '14px', borderRadius: '12px', border: '1px solid #ffedd5', marginBottom: '14px' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#ea580c', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Heart size={14} /> Favorite Shared Memory
                  </div>
                  <div style={{ color: '#7c2d12', marginTop: '4px', fontSize: '1rem', fontStyle: 'italic' }}>
                    "{mem.favoriteMemory}"
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {mem.tags.map((tag, idx) => (
                  <span key={idx} style={{ background: '#f1f5f9', color: '#475569', padding: '4px 10px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: '600' }}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
