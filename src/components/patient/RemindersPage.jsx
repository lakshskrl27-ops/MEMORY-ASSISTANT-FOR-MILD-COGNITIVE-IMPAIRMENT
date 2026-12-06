import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, CheckCircle2, Volume2, Calendar, AlertCircle } from 'lucide-react';

export const RemindersPage = () => {
  const { reminders, markReminderComplete, speakText } = useApp();
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'today' | 'upcoming' | 'completed' | 'missed'

  const filteredReminders = reminders.filter(r => {
    if (activeFilter === 'today') return r.status === 'pending';
    if (activeFilter === 'completed') return r.status === 'completed';
    if (activeFilter === 'missed') return r.status === 'missed';
    return true;
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Clock size={36} style={{ color: '#0284c7' }} /> Daily Reminders
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem' }}>View and mark your daily routine activities as completed.</p>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['all', 'today', 'completed', 'missed'].map(filterKey => (
            <button
              key={filterKey}
              className={`btn ${activeFilter === filterKey ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveFilter(filterKey)}
              style={{ textTransform: 'capitalize', padding: '10px 18px', minHeight: '44px' }}
            >
              {filterKey === 'today' ? "Today's Pending" : filterKey}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {filteredReminders.map(rem => (
          <div 
            key={rem.id} 
            className="card"
            style={{ 
              borderLeft: `8px solid ${rem.status === 'completed' ? '#16a34a' : rem.status === 'missed' ? '#dc2626' : '#0284c7'}`,
              background: rem.status === 'completed' ? '#f0fdf4' : '#ffffff'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a' }}>{rem.title}</span>
                  <span className={`badge badge-${rem.status}`}>{rem.status}</span>
                  <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '4px 12px', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '700' }}>
                    {rem.category}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '8px', color: '#0284c7', fontWeight: '700', fontSize: '1.1rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={18} /> Scheduled: {rem.time}
                  </span>
                  <span>Repeat: {rem.repeat}</span>
                </div>

                <p style={{ color: '#475569', marginTop: '10px', fontSize: '1.05rem' }}>{rem.notes}</p>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <button 
                  className="btn btn-secondary"
                  onClick={() => speakText(`Reminder: ${rem.title}. Scheduled for ${rem.time}. ${rem.notes}`)}
                  title="Listen to reminder"
                >
                  <Volume2 size={22} />
                </button>

                {rem.status !== 'completed' ? (
                  <button className="btn btn-success btn-lg" onClick={() => markReminderComplete(rem.id)}>
                    <CheckCircle2 size={24} /> Complete
                  </button>
                ) : (
                  <div style={{ color: '#16a34a', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '1.1rem' }}>
                    <CheckCircle2 size={24} /> Done at {rem.completedAt || '08:15 AM'}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
