import mongoose from 'mongoose';

const caretakerProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: String,
  role: String,
  email: String,
  phone: String,
  avatar: String,
  patientsManaged: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('CaretakerProfile', caretakerProfileSchema);
