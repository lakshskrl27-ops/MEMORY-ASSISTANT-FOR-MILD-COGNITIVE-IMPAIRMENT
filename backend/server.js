import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database.js';
import authRoutes from './routes/auth.js';
import patientRoutes from './routes/patient.js';
import caretakerRoutes from './routes/caretaker.js';
import remindersRoutes from './routes/reminders.js';
import medicationsRoutes from './routes/medications.js';
import appointmentsRoutes from './routes/appointments.js';
import memoriesRoutes from './routes/memories.js';
import emergencyContactsRoutes from './routes/emergencyContacts.js';
import exerciseRoutes from './routes/exercise.js';
import alertsRoutes from './routes/alerts.js';
import messagesRoutes from './routes/messages.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/caretaker', caretakerRoutes);
app.use('/api/reminders', remindersRoutes);
app.use('/api/medications', medicationsRoutes);
app.use('/api/appointments', appointmentsRoutes);
app.use('/api/memories', memoriesRoutes);
app.use('/api/emergency-contacts', emergencyContactsRoutes);
app.use('/api/exercise', exerciseRoutes);
app.use('/api/alerts', alertsRoutes);
app.use('/api/messages', messagesRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running', timestamp: new Date() });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
