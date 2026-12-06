import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { MedicalDisclaimer } from './components/common/MedicalDisclaimer';
import { LoginPage } from './components/common/LoginPage';

// Patient Pages
import { PatientDashboard } from './components/patient/PatientDashboard';
import { PatientProfilePage } from './components/patient/PatientProfilePage';
import { RemindersPage } from './components/patient/RemindersPage';
import { MedicationPage } from './components/patient/MedicationPage';
import { AppointmentsPage } from './components/patient/AppointmentsPage';
import { ImportantMemoriesPage } from './components/patient/ImportantMemoriesPage';
import { VoiceAssistantPage } from './components/patient/VoiceAssistantPage';
import { MemoryExercisesPage } from './components/patient/MemoryExercisesPage';
import { PatientProgressPage } from './components/patient/PatientProgressPage';
import { PatientEmergencyPage } from './components/patient/PatientEmergencyPage';

// Caretaker Pages
import { CaretakerDashboard } from './components/caretaker/CaretakerDashboard';
import { PatientManagementPage } from './components/caretaker/PatientManagementPage';
import { ReminderManagementPage } from './components/caretaker/ReminderManagementPage';
import { MedicationManagementPage } from './components/caretaker/MedicationManagementPage';
import { AppointmentManagementPage } from './components/caretaker/AppointmentManagementPage';
import { MemoryManagementPage } from './components/caretaker/MemoryManagementPage';
import { AlertsCenterPage } from './components/caretaker/AlertsCenterPage';
import { CaretakerProgressPage } from './components/caretaker/CaretakerProgressPage';
import { MessagingPage } from './components/caretaker/MessagingPage';
import { EmergencyContactsPage } from './components/caretaker/EmergencyContactsPage';

const MainAppContent = () => {
  const { isAuthenticated, role, patientTab, caretakerTab, toast } = useApp();

  const renderPatientView = () => {
    switch (patientTab) {
      case 'profile':
        return <PatientProfilePage />;
      case 'reminders':
        return <RemindersPage />;
      case 'medication':
        return <MedicationPage />;
      case 'appointments':
        return <AppointmentsPage />;
      case 'memories':
        return <ImportantMemoriesPage />;
      case 'voice':
        return <VoiceAssistantPage />;
      case 'exercises':
        return <MemoryExercisesPage />;
      case 'progress':
        return <PatientProgressPage />;
      case 'emergency':
        return <PatientEmergencyPage />;
      case 'dashboard':
      default:
        return <PatientDashboard />;
    }
  };

  const renderCaretakerView = () => {
    switch (caretakerTab) {
      case 'patient-management':
        return <PatientManagementPage />;
      case 'reminders':
        return <ReminderManagementPage />;
      case 'medications':
        return <MedicationManagementPage />;
      case 'appointments':
        return <AppointmentManagementPage />;
      case 'memories':
        return <MemoryManagementPage />;
      case 'alerts':
        return <AlertsCenterPage />;
      case 'progress':
        return <CaretakerProgressPage />;
      case 'messages':
        return <MessagingPage />;
      case 'emergency-contacts':
        return <EmergencyContactsPage />;
      case 'dashboard':
      default:
        return <CaretakerDashboard />;
    }
  };

  return (
    <div className="app-container">
      {/* Interactive Toast Notification Banner */}
      {toast && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '20px',
          zIndex: 9999,
          background: toast.type === 'danger' ? '#dc2626' : toast.type === 'success' ? '#16a34a' : '#0284c7',
          color: 'white',
          padding: '14px 24px',
          borderRadius: '14px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          fontWeight: '700',
          fontSize: '1.05rem',
          maxWidth: '420px',
          animation: 'slideIn 0.3s ease-out'
        }}>
          {toast.message}
        </div>
      )}

      {/* Unauthenticated View -> Enforce Login Page */}
      {!isAuthenticated ? (
        <>
          <main className="main-content">
            <LoginPage />
          </main>
          <MedicalDisclaimer />
        </>
      ) : (
        /* Authenticated View -> Render Header & Protected Dashboard Views */
        <>
          <Header />
          <main className="main-content">
            {role === 'patient' ? renderPatientView() : renderCaretakerView()}
          </main>
          <MedicalDisclaimer />
        </>
      )}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

export default App;
