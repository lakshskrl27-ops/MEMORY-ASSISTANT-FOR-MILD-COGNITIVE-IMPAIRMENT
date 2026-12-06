import express from 'express';
import EmergencyContact from '../models/EmergencyContact.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all emergency contacts for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const contacts = await EmergencyContact.find({ userId: req.userId }).sort({ priority: 1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create emergency contact
router.post('/', authMiddleware, async (req, res) => {
  try {
    const contact = new EmergencyContact({
      userId: req.userId,
      ...req.body
    });
    await contact.save();
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update emergency contact
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const contact = await EmergencyContact.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete emergency contact
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await EmergencyContact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Emergency contact deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
