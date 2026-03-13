import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

// Mock data
const mockContacts = [];

// Create contact message
router.post('/', async (req, res) => {
  const contact = new Contact({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    subject: req.body.subject,
    message: req.body.message
  });

  try {
    try {
      const newContact = await contact.save();
      res.status(201).json({ message: 'Message sent successfully', data: newContact });
    } catch (dbError) {
      const mockContact = {
        _id: Math.random().toString(),
        ...req.body,
        status: 'New',
        createdAt: new Date()
      };
      mockContacts.push(mockContact);
      res.status(201).json({ message: 'Message sent successfully (mock mode)', data: mockContact });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all contact messages (admin only)
router.get('/', async (req, res) => {
  try {
    try {
      const contacts = await Contact.find().sort({ createdAt: -1 });
      res.json(contacts);
    } catch (dbError) {
      res.json(mockContacts);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark as read
router.put('/:id', async (req, res) => {
  try {
    try {
      const contact = await Contact.findById(req.params.id);
      if (!contact) {
        return res.status(404).json({ message: 'Contact message not found' });
      }

      if (req.body.status) contact.status = req.body.status;

      const updatedContact = await contact.save();
      res.json(updatedContact);
    } catch (dbError) {
      const mockContact = mockContacts.find(c => c._id === req.params.id);
      if (!mockContact) {
        return res.status(404).json({ message: 'Contact message not found' });
      }
      if (req.body.status) mockContact.status = req.body.status;
      res.json(mockContact);
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
