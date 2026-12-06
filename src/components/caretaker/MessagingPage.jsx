import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MessageSquare, Send, User, HeartHandshake, Sparkles } from 'lucide-react';

export const MessagingPage = () => {
  const { messages, sendMessage, role, patient, caretaker } = useApp();
  const [text, setText] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(text, role);
    setText('');
  };

  const handleQuickPrompt = (promptText) => {
    sendMessage(promptText, role);
  };

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <MessageSquare size={36} style={{ color: '#0284c7' }} /> Patient-Caretaker Messages
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1rem' }}>
          Direct, instant message communication channel between Eleanor Vance and Dr. Sarah Jenkins.
        </p>
      </div>

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        {/* Chat Header */}
        <div style={{ background: '#0f172a', color: 'white', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <img src={role === 'patient' ? caretaker.avatar : patient.avatar} alt="Avatar" style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover' }} />
          <div>
            <div style={{ fontWeight: '800', fontSize: '1.2rem' }}>
              {role === 'patient' ? caretaker.name : patient.name}
            </div>
            <div style={{ fontSize: '0.85rem', color: '#38bdf8' }}>
              {role === 'patient' ? 'Primary Caretaker (Online)' : 'Patient (Active)'}
            </div>
          </div>
        </div>

        {/* Message Feed */}
        <div style={{ height: '380px', overflowY: 'auto', padding: '24px', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {messages.map(msg => {
            const isMe = msg.sender === role;
            return (
              <div 
                key={msg.id}
                style={{
                  alignSelf: isMe ? 'flex-end' : 'flex-start',
                  maxWidth: '75%',
                  background: isMe ? '#0284c7' : '#ffffff',
                  color: isMe ? 'white' : '#0f172a',
                  padding: '14px 18px',
                  borderRadius: isMe ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  border: isMe ? 'none' : '1px solid #e2e8f0'
                }}
              >
                <div style={{ fontSize: '1.05rem', fontWeight: '500', lineHeight: '1.5' }}>{msg.text}</div>
                <div style={{ fontSize: '0.75rem', marginTop: '6px', textAlign: 'right', opacity: 0.85 }}>
                  {msg.timestamp}
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Message Suggestions */}
        <div style={{ padding: '12px 20px', background: '#f1f5f9', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '8px', overflowX: 'auto' }}>
          {role === 'caretaker' ? (
            <>
              <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }} onClick={() => handleQuickPrompt("Good morning Eleanor! How are you feeling today?")}>
                "Good morning Eleanor!"
              </button>
              <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }} onClick={() => handleQuickPrompt("Don't forget your afternoon medication!")}>
                "Remember afternoon meds"
              </button>
              <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }} onClick={() => handleQuickPrompt("David called and sent his love!")}>
                "David sent his love"
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }} onClick={() => handleQuickPrompt("I took my morning medication!")}>
                "I took my meds"
              </button>
              <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }} onClick={() => handleQuickPrompt("I finished my garden walk today.")}>
                "Finished my garden walk"
              </button>
              <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }} onClick={() => handleQuickPrompt("Can we talk about my next doctor appointment?")}>
                "Doctor appointment question"
              </button>
            </>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} style={{ padding: '16px 20px', display: 'flex', gap: '12px', background: 'white' }}>
          <input 
            type="text"
            className="form-input"
            placeholder="Type a message..."
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0 24px' }}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};
