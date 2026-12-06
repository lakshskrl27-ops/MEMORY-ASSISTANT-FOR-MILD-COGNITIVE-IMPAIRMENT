import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Mic, MicOff, Volume2, Sparkles, MessageCircle, HelpCircle, AlertCircle } from 'lucide-react';

export const VoiceAssistantPage = () => {
  const { reminders, medications, appointments, emergencyContacts, speakText, patient } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setSpeechSupported(false);
    }
  }, []);

  const handleSpeechListen = () => {
    if (!speechSupported) {
      alert("Browser speech recognition is not supported in this browser. Please click any example prompt below!");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setResponse("Listening to your voice... Speak now!");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      processQuery(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      setResponse("Could not catch your voice clearly. Please try clicking one of the example questions below!");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const processQuery = (userText) => {
    const text = userText.toLowerCase();
    let reply = "";

    if (text.includes("today") || text.includes("schedule") || text.includes("remind")) {
      const todayRem = reminders.filter(r => r.status === 'pending');
      if (todayRem.length > 0) {
        reply = `Hello ${patient.name.split(' ')[0]}! You have ${todayRem.length} pending reminder${todayRem.length > 1 ? 's' : ''} today. Your next activity is "${todayRem[0].title}" scheduled for ${todayRem[0].time}.`;
      } else {
        reply = `Hello ${patient.name.split(' ')[0]}! All your daily reminders for today are already completed! Wonderful job!`;
      }
    } else if (text.includes("medicine") || text.includes("medication") || text.includes("pill") || text.includes("take")) {
      const pendingMeds = medications.filter(m => m.status === 'pending');
      if (pendingMeds.length > 0) {
        reply = `Your next scheduled medicine is ${pendingMeds[0].name}, dosage ${pendingMeds[0].dosage}, scheduled at ${pendingMeds[0].time}. Instructions: ${pendingMeds[0].instructions}.`;
      } else {
        reply = `You have taken all your scheduled medications for today! Everything is up to date.`;
      }
    } else if (text.includes("appointment") || text.includes("doctor") || text.includes("visit") || text.includes("clinic")) {
      if (appointments.length > 0) {
        reply = `Your next upcoming appointment is "${appointments[0].title}" with ${appointments[0].doctor} on ${appointments[0].date} at ${appointments[0].time} located at ${appointments[0].location}.`;
      } else {
        reply = `You have no upcoming medical appointments scheduled right now.`;
      }
    } else if (text.includes("emergency") || text.includes("contact") || text.includes("call") || text.includes("help")) {
      const primaryContact = emergencyContacts[0];
      reply = `Your primary emergency contact is ${primaryContact.name}, ${primaryContact.relationship}. Phone number is ${primaryContact.phone}. You can also call Emergency Services 911 at any time.`;
    } else {
      reply = `I heard: "${userText}". You can ask me about today's reminders, medication timing, doctor appointments, or emergency contact details!`;
    }

    setResponse(reply);
    speakText(reply);
  };

  const handlePromptClick = (promptText) => {
    setQuery(promptText);
    processQuery(promptText);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
          <Volume2 size={40} style={{ color: '#0284c7' }} /> Voice Assistant
        </h1>
        <p style={{ color: '#475569', fontSize: '1.15rem', marginTop: '6px' }}>
          Tap the big microphone button or select any sample question to get audio answers out loud.
        </p>
      </div>

      {/* Mic Trigger */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginBottom: '36px' }}>
        <button 
          onClick={handleSpeechListen}
          style={{
            width: '140px',
            height: '140px',
            borderRadius: '50%',
            background: isListening 
              ? 'linear-gradient(135deg, #ef4444, #dc2626)' 
              : 'linear-gradient(135deg, #0284c7, #0369a1)',
            color: 'white',
            border: '4px solid white',
            boxShadow: isListening ? '0 0 30px rgba(239, 68, 68, 0.6)' : '0 10px 25px rgba(2, 132, 199, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            animation: isListening ? 'pulse-sos 1.5s infinite' : 'none'
          }}
          title="Click to speak"
        >
          {isListening ? <MicOff size={56} /> : <Mic size={56} />}
        </button>

        <div style={{ fontSize: '1.2rem', fontWeight: '700', color: isListening ? '#dc2626' : '#0369a1' }}>
          {isListening ? "Listening... Speak now!" : "Tap Mic to Talk"}
        </div>
      </div>

      {/* Interactive Speech Response Box */}
      {response && (
        <div className="card" style={{ background: '#f0f9ff', borderColor: '#7dd3fc', marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <div style={{ fontWeight: '800', color: '#0369a1', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={20} /> Assistant Answer:
            </div>
            <button className="btn btn-secondary btn-icon-only" onClick={() => speakText(response)}>
              <Volume2 size={20} />
            </button>
          </div>

          <div style={{ fontSize: '1.25rem', color: '#0f172a', lineHeight: '1.6', fontWeight: '600' }}>
            {response}
          </div>
        </div>
      )}

      {/* Preset Command Buttons */}
      <div className="card">
        <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <HelpCircle size={22} style={{ color: '#0284c7' }} /> Recommended Voice Commands
        </h3>

        <div className="grid-2">
          <button className="btn btn-secondary" onClick={() => handlePromptClick("What do I have today?")} style={{ justifyContent: 'flex-start', padding: '16px' }}>
            <MessageCircle size={20} style={{ color: '#0284c7' }} /> "What do I have today?"
          </button>
          
          <button className="btn btn-secondary" onClick={() => handlePromptClick("When should I take my medicine?")} style={{ justifyContent: 'flex-start', padding: '16px' }}>
            <MessageCircle size={20} style={{ color: '#0d9488' }} /> "When should I take my medicine?"
          </button>

          <button className="btn btn-secondary" onClick={() => handlePromptClick("What is my next appointment?")} style={{ justifyContent: 'flex-start', padding: '16px' }}>
            <MessageCircle size={20} style={{ color: '#ea580c' }} /> "What is my next appointment?"
          </button>

          <button className="btn btn-secondary" onClick={() => handlePromptClick("Who is my emergency contact?")} style={{ justifyContent: 'flex-start', padding: '16px' }}>
            <MessageCircle size={20} style={{ color: '#dc2626' }} /> "Who is my emergency contact?"
          </button>
        </div>
      </div>
    </div>
  );
};
