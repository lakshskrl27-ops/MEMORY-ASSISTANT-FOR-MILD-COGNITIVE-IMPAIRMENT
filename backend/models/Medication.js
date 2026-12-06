import mongoose from 'mongoose';

const medicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: String,
  dosage: String,
  time: String,
  frequency: String,
  instructions: String,
  startDate: String,
  endDate: String,
  status: {
    type: String,
    enum: ['taken', 'pending', 'missed'],
    default: 'pending'
  },
  takenAt: String,
  icon: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Medication', medicationSchema);
