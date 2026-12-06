import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialPatientProfile,
  initialCaretakerProfile,
  initialReminders,
  initialMedications,
  initialAppointments,
  initialMemories,
  initialEmergencyContacts,
  initialExerciseHistory,
  initialAlerts,
  initialMessages
} from '../data/initialData';
import { getActiveSession, clearActiveSession, syncUserProfileEmail } from '../services/authService';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Session Authentication State
  const [activeSession, setActiveSession] = useState(() => getActiveSession());
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!getActiveSession());
  const [currentUser, setCurrentUser] = useState(() => {
    const sess = getActiveSession();
    return sess ? sess.user : null;
  });

  // Active Role: 'patient' or 'caretaker'
  const [role, setRole] = useState(() => {
    const sess = getActiveSession();
    if (sess) return sess.user.role;
    return localStorage.getItem('mci_role') || 'patient';
  });

  // Active View Tab for Patient UI
  const [patientTab, setPatientTab] = useState('dashboard');
  // Active View Tab for Caretaker UI
  const [caretakerTab, setCaretakerTab] = useState('dashboard');

  // Accessibility Font Scale: 1 (standard), 1.15 (large), 1.3 (extra-large)
  const [fontScale, setFontScale] = useState(() => {
    return parseFloat(localStorage.getItem('mci_font_scale')) || 1;
  });

  // Auth / Login Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Core Data States with LocalStorage Persistence
  const [patient, setPatient] = useState(() => {
    const saved = localStorage.getItem('mci_patient');
    return saved ? JSON.parse(saved) : initialPatientProfile;
  });

  const [caretaker, setCaretaker] = useState(() => {
    const saved = localStorage.getItem('mci_caretaker');
    return saved ? JSON.parse(saved) : initialCaretakerProfile;
  });

  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem('mci_reminders');
    return saved ? JSON.parse(saved) : initialReminders;
  });

  const [medications, setMedications] = useState(() => {
    const saved = localStorage.getItem('mci_medications');
    return saved ? JSON.parse(saved) : initialMedications;
  });

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('mci_appointments');
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  const [memories, setMemories] = useState(() => {
    const saved = localStorage.getItem('mci_memories');
    return saved ? JSON.parse(saved) : initialMemories;
  });

  const [emergencyContacts, setEmergencyContacts] = useState(() => {
    const saved = localStorage.getItem('mci_emergency_contacts');
    return saved ? JSON.parse(saved) : initialEmergencyContacts;
  });

  const [exerciseHistory, setExerciseHistory] = useState(() => {
    const saved = localStorage.getItem('mci_exercise_history');
    return saved ? JSON.parse(saved) : initialExerciseHistory;
  });

  const [alerts, setAlerts] = useState(() => {
    const saved = localStorage.getItem('mci_alerts');
    return saved ? JSON.parse(saved) : initialAlerts;
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('mci_messages');
    return saved ? JSON.parse(saved) : initialMessages;
  });

  // Toast Notification state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Sync states to LocalStorage
  useEffect(() => {
    localStorage.setItem('mci_role', role);
    setCurrentUser(role === 'patient' ? patient : caretaker);
  }, [role, patient, caretaker]);

  useEffect(() => {
    localStorage.setItem('mci_font_scale', fontScale);
    document.documentElement.style.setProperty('--font-scale', fontScale);
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem('mci_patient', JSON.stringify(patient));
    syncUserProfileEmail({ role: 'patient', profile: patient });
  }, [patient]);

  useEffect(() => {
    localStorage.setItem('mci_caretaker', JSON.stringify(caretaker));
    syncUserProfileEmail({ role: 'caretaker', profile: caretaker });
  }, [caretaker]);

  useEffect(() => {
    localStorage.setItem('mci_reminders', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem('mci_medications', JSON.stringify(medications));
  }, [medications]);

  useEffect(() => {
    localStorage.setItem('mci_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('mci_memories', JSON.stringify(memories));
  }, [memories]);

  useEffect(() => {
    localStorage.setItem('mci_emergency_contacts', JSON.stringify(emergencyContacts));
  }, [emergencyContacts]);

  useEffect(() => {
    localStorage.setItem('mci_exercise_history', JSON.stringify(exerciseHistory));
  }, [exerciseHistory]);

  useEffect(() => {
    localStorage.setItem('mci_alerts', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem('mci_messages', JSON.stringify(messages));
  }, [messages]);

  // Speech Synthesis helper
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop ongoing speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9; // Slightly slower for senior clarity
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } else {
      showToast("Text-to-speech is not supported on this browser.", "warning");
    }
  };

  // Actions for Patient & Caretaker

  // 1. Reminders
  const addReminder = (reminderData) => {
    const newRem = {
      id: 'rem-' + Date.now(),
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      ...reminderData
    };
    setReminders(prev => [newRem, ...prev]);
    showToast("Reminder created successfully!", "success");
  };

  const updateReminder = (id, updatedFields) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, ...updatedFields } : r));
    showToast("Reminder updated!", "success");
  };

  const deleteReminder = (id) => {
    setReminders(prev => prev.filter(r => r.id !== id));
    showToast("Reminder deleted.", "info");
  };

  const markReminderComplete = (id) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setReminders(prev => prev.map(r => r.id === id ? { ...r, status: 'completed', completedAt: timeStr } : r));
    showToast("Reminder marked as completed! Great job!", "success");
    speakText("Reminder completed. Excellent job Eleanor!");
  };

  // 2. Medications
  const addMedication = (medData) => {
    const newMed = {
      id: 'med-' + Date.now(),
      status: 'pending',
      ...medData
    };
    setMedications(prev => [newMed, ...prev]);
    showToast("Medication added to schedule!", "success");
  };

  const updateMedication = (id, updatedFields) => {
    setMedications(prev => prev.map(m => m.id === id ? { ...m, ...updatedFields } : m));
    showToast("Medication updated!", "success");
  };

  const deleteMedication = (id) => {
    setMedications(prev => prev.filter(m => m.id !== id));
    showToast("Medication removed.", "info");
  };

  const markMedicationTaken = (id) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let medName = "";
    setMedications(prev => prev.map(m => {
      if (m.id === id) {
        medName = m.name;
        return { ...m, status: 'taken', takenAt: timeStr };
      }
      return m;
    }));
    showToast(`Marked ${medName} as taken!`, "success");
    speakText(`You have taken ${medName}. Thank you!`);
  };

  // 3. Appointments
  const addAppointment = (aptData) => {
    const newApt = {
      id: 'apt-' + Date.now(),
      ...aptData
    };
    setAppointments(prev => [newApt, ...prev]);
    showToast("Appointment added!", "success");
  };

  const updateAppointment = (id, updatedFields) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...updatedFields } : a));
    showToast("Appointment updated!", "success");
  };

  const deleteAppointment = (id) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
    showToast("Appointment removed.", "info");
  };

  // 4. Important Memories
  const addMemory = (memData) => {
    const newMem = {
      id: 'mem-' + Date.now(),
      tags: memData.tags || ["Memory"],
      ...memData
    };
    setMemories(prev => [newMem, ...prev]);
    showToast("Important memory saved!", "success");
  };

  const updateMemory = (id, updatedFields) => {
    setMemories(prev => prev.map(m => m.id === id ? { ...m, ...updatedFields } : m));
    showToast("Memory updated!", "success");
  };

  const deleteMemory = (id) => {
    setMemories(prev => prev.filter(m => m.id !== id));
    showToast("Memory removed.", "info");
  };

  // 5. Emergency Contacts
  const addEmergencyContact = (contactData) => {
    const newContact = {
      id: 'em-' + Date.now(),
      ...contactData
    };
    setEmergencyContacts(prev => [...prev, newContact]);
    showToast("Emergency contact added!", "success");
  };

  const updateEmergencyContact = (id, updatedFields) => {
    setEmergencyContacts(prev => prev.map(c => c.id === id ? { ...c, ...updatedFields } : c));
    showToast("Emergency contact updated!", "success");
  };

  const deleteEmergencyContact = (id) => {
    setEmergencyContacts(prev => prev.filter(c => c.id !== id));
    showToast("Contact deleted.", "info");
  };

  // 6. Emergency SOS Trigger
  const triggerEmergencySOS = (contactName = "Caretaker & Emergency Services") => {
    const timestampStr = new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' });
    const newAlert = {
      id: 'alt-' + Date.now(),
      timestamp: timestampStr,
      type: "Emergency SOS",
      severity: "danger",
      message: `Emergency SOS triggered by Patient Eleanor Vance! Dispatch requested to ${contactName}.`,
      resolved: false,
      patientName: patient.name
    };
    setAlerts(prev => [newAlert, ...prev]);
    showToast("🚨 EMERGENCY SOS SENT! Caretaker and Emergency contacts notified.", "danger");
    speakText("Emergency SOS alert sent. Help has been requested from your caretaker.");
  };

  const resolveAlert = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, resolved: true } : a));
    showToast("Alert marked as resolved.", "success");
  };

  // 7. Messages
  const sendMessage = (text, senderRole = role) => {
    if (!text.trim()) return;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = {
      id: 'msg-' + Date.now(),
      sender: senderRole,
      text: text.trim(),
      timestamp: timeStr,
      date: "Today"
    };
    setMessages(prev => [...prev, newMsg]);
    
    // Auto-reply simulation for Caretaker when patient sends a message
    if (senderRole === 'patient') {
      setTimeout(() => {
        const autoReply = {
          id: 'msg-' + (Date.now() + 1),
          sender: 'caretaker',
          text: `Thank you for your message, Eleanor! Dr. Sarah has received your note: "${text.trim()}". We will check in with you shortly!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          date: "Today"
        };
        setMessages(prev => [...prev, autoReply]);
      }, 2000);
    }
  };

  // 8. Memory Exercises Recording
  const recordExerciseScore = (exerciseName, score, details) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const newRecord = {
      id: 'ex-' + Date.now(),
      date: todayStr,
      exercise: exerciseName,
      score: score,
      total: 100,
      details: details
    };
    setExerciseHistory(prev => [newRecord, ...prev]);
    showToast(`Score saved: ${score}/100 in ${exerciseName}!`, "success");
  };

  // 10. Profile Photo Updates
  const updatePatientPhoto = (newUrl) => {
    setPatient(prev => ({ ...prev, avatar: newUrl }));
    showToast("Patient profile photo updated successfully!", "success");
  };

  const updateCaretakerPhoto = (newUrl) => {
    setCaretaker(prev => ({ ...prev, avatar: newUrl }));
    showToast("Caretaker profile photo updated successfully!", "success");
  };

  // 11. User Session Login & Logout Handlers
  const loginUser = (userRecord) => {
    setIsAuthenticated(true);
    setCurrentUser(userRecord);
    setRole(userRecord.role);
    localStorage.setItem('mci_role', userRecord.role);
    showToast(`Welcome back, ${userRecord.name}! Authenticated as ${userRecord.role.toUpperCase()}.`, "success");
  };

  const logoutUser = () => {
    clearActiveSession();
    setIsAuthenticated(false);
    setCurrentUser(null);
    showToast("Signed out successfully.", "info");
  };

  // 12. Reset Demo Data
  const resetDemoData = () => {
    setPatient(initialPatientProfile);
    setCaretaker(initialCaretakerProfile);
    setReminders(initialReminders);
    setMedications(initialMedications);
    setAppointments(initialAppointments);
    setMemories(initialMemories);
    setEmergencyContacts(initialEmergencyContacts);
    setExerciseHistory(initialExerciseHistory);
    setAlerts(initialAlerts);
    setMessages(initialMessages);
    localStorage.clear();
    setIsAuthenticated(false);
    setCurrentUser(null);
    showToast("Application reset to initial demo data!", "success");
  };

  return (
    <AppContext.Provider value={{
      isAuthenticated,
      currentUser,
      loginUser,
      logoutUser,
      role, setRole,
      patientTab, setPatientTab,
      caretakerTab, setCaretakerTab,
      fontScale, setFontScale,
      isAuthModalOpen, setIsAuthModalOpen,
      patient, setPatient, updatePatientPhoto,
      caretaker, setCaretaker, updateCaretakerPhoto,
      reminders, addReminder, updateReminder, deleteReminder, markReminderComplete,
      medications, addMedication, updateMedication, deleteMedication, markMedicationTaken,
      appointments, addAppointment, updateAppointment, deleteAppointment,
      memories, addMemory, updateMemory, deleteMemory,
      emergencyContacts, addEmergencyContact, updateEmergencyContact, deleteEmergencyContact,
      exerciseHistory, recordExerciseScore,
      alerts, triggerEmergencySOS, resolveAlert,
      messages, sendMessage,
      toast, showToast,
      speakText, resetDemoData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
