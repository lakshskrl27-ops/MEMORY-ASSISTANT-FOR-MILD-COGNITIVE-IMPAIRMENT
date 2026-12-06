import express from 'express';
import PatientProfile from '../models/PatientProfile.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get patient profile
router.get('/', authMiddleware, async (req, res) => {
  try {
    const profile = await PatientProfile.findOne({ userId: req.userId });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update patient profile
router.put('/', authMiddleware, async (req, res) => {
  try {
    const profile = await PatientProfile.findOneAndUpdate(
      { userId: req.userId },
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
