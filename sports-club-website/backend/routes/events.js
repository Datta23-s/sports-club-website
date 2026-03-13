import express from 'express';
import Event from '../models/Event.js';

const router = express.Router();

// Mock data for testing without MongoDB
const mockEvents = [
  {
    _id: '1',
    title: 'Football Training - Beginners',
    description: 'Basic football skills training session for beginners. Learn ball control, basic passes, and shooting techniques.',
    date: new Date('2024-04-15'),
    time: '10:00 AM',
    location: 'Main Stadium - Field A',
    type: 'Training',
    capacity: 30,
    registrations: 15
  },
  {
    _id: '2',
    title: 'Cricket Match - Friendly',
    description: 'Friendly cricket match between two club teams. All-rounder performance showcase.',
    date: new Date('2024-04-20'),
    time: '2:00 PM',
    location: 'Cricket Ground - Main Pitch',
    type: 'Match',
    capacity: 50,
    registrations: 45
  },
  {
    _id: '3',
    title: 'Basketball Tournament',
    description: 'Inter-club basketball tournament with 8 teams competing. Win prizes and showcase your skills!',
    date: new Date('2024-05-01'),
    time: '3:30 PM',
    location: 'Indoor Court - Gym Hall B',
    type: 'Tournament',
    capacity: 100,
    registrations: 87
  }
];

// Get all events
router.get('/', async (req, res) => {
  try {
    // Try to fetch from MongoDB, fallback to mock data
    try {
      const events = await Event.find().sort({ date: 1 });
      res.json(events);
    } catch (dbError) {
      console.log('Using mock data for events');
      res.json(mockEvents);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single event
router.get('/:id', async (req, res) => {
  try {
    try {
      const event = await Event.findById(req.params.id);
      if (!event) {
        return res.status(404).json({ message: 'Event not found' });
      }
      res.json(event);
    } catch (dbError) {
      const mockEvent = mockEvents.find(e => e._id === req.params.id);
      if (!mockEvent) {
        return res.status(404).json({ message: 'Event not found' });
      }
      res.json(mockEvent);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create event
router.post('/', async (req, res) => {
  const event = new Event({
    title: req.body.title,
    description: req.body.description,
    date: req.body.date,
    time: req.body.time,
    location: req.body.location,
    type: req.body.type,
    capacity: req.body.capacity
  });

  try {
    try {
      const newEvent = await event.save();
      res.status(201).json(newEvent);
    } catch (dbError) {
      // Return mock response
      res.status(201).json({ 
        _id: Math.random().toString(), 
        ...req.body,
        message: 'Data saved in mock mode (not in database)'
      });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update event
router.put('/:id', async (req, res) => {
  try {
    try {
      const event = await Event.findById(req.params.id);
      if (!event) {
        return res.status(404).json({ message: 'Event not found' });
      }

      if (req.body.title) event.title = req.body.title;
      if (req.body.description) event.description = req.body.description;
      if (req.body.date) event.date = req.body.date;
      if (req.body.time) event.time = req.body.time;
      if (req.body.location) event.location = req.body.location;
      if (req.body.type) event.type = req.body.type;
      if (req.body.capacity) event.capacity = req.body.capacity;

      const updatedEvent = await event.save();
      res.json(updatedEvent);
    } catch (dbError) {
      const mockEvent = mockEvents.find(e => e._id === req.params.id);
      if (!mockEvent) {
        return res.status(404).json({ message: 'Event not found' });
      }
      res.json({ ...mockEvent, ...req.body, message: 'Mock mode - not saved to database' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete event
router.delete('/:id', async (req, res) => {
  try {
    try {
      const event = await Event.findById(req.params.id);
      if (!event) {
        return res.status(404).json({ message: 'Event not found' });
      }

      await Event.deleteOne({ _id: req.params.id });
      res.json({ message: 'Event deleted successfully' });
    } catch (dbError) {
      res.json({ message: 'Event deleted (mock mode)' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
