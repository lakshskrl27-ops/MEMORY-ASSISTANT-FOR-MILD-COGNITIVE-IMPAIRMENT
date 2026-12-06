import express from 'express';
import Exercise from '../models/Exercise.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all exercises for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const exercises = await Exercise.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(exercises);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create exercise
router.post('/', authMiddleware, async (req, res) => {
  try {
    const exercise = new Exercise({
      userId: req.userId,
      ...req.body
    });
    await exercise.save();
    res.json(exercise);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update exercise
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const exercise = await Exercise.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(exercise);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete exercise
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Exercise.findByIdAndDelete(req.params.id);
    res.json({ message: 'Exercise deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
