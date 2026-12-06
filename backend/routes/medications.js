import express from 'express';
import Medication from '../models/Medication.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all medications for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const medications = await Medication.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(medications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create medication
router.post('/', authMiddleware, async (req, res) => {
  try {
    const medication = new Medication({
      userId: req.userId,
      ...req.body
    });
    await medication.save();
    res.json(medication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update medication
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const medication = await Medication.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(medication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete medication
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Medication.findByIdAndDelete(req.params.id);
    res.json({ message: 'Medication deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
