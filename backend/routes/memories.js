import express from 'express';
import Memory from '../models/Memory.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all memories for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const memories = await Memory.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(memories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create memory
router.post('/', authMiddleware, async (req, res) => {
  try {
    const memory = new Memory({
      userId: req.userId,
      ...req.body
    });
    await memory.save();
    res.json(memory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update memory
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const memory = await Memory.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(memory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete memory
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Memory.findByIdAndDelete(req.params.id);
    res.json({ message: 'Memory deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
