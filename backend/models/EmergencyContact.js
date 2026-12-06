import mongoose from 'mongoose';

const emergencyContactSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: String,
  relationship: String,
  phone: String,
  email: String,
  address: String,
  priority: {
    type: String,
    enum: ['primary', 'secondary', 'tertiary'],
    default: 'secondary'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('EmergencyContact', emergencyContactSchema);
