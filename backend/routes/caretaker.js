import express from 'express';
import CaretakerProfile from '../models/CaretakerProfile.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get caretaker profile
router.get('/', authMiddleware, async (req, res) => {
  try {
    const profile = await CaretakerProfile.findOne({ userId: req.userId });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update caretaker profile
router.put('/', authMiddleware, async (req, res) => {
  try {
    const profile = await CaretakerProfile.findOneAndUpdate(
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
