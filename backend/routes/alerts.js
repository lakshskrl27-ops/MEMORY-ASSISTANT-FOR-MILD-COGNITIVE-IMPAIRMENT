import express from 'express';
import Alert from '../models/Alert.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all alerts for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const alerts = await Alert.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create alert
router.post('/', authMiddleware, async (req, res) => {
  try {
    const alert = new Alert({
      userId: req.userId,
      ...req.body
    });
    await alert.save();
    res.json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update alert
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete alert
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Alert.findByIdAndDelete(req.params.id);
    res.json({ message: 'Alert deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
