import mongoose from 'mongoose';

const patientProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: String,
  email: String,
  age: Number,
  diagnosis: String,
  stage: String,
  caretakerName: String,
  doctorContact: String,
  address: String,
  bloodGroup: String,
  allergies: String,
  notes: String,
  avatar: String,
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('PatientProfile', patientProfileSchema);
