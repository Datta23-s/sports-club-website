import express from 'express';
import Member from '../models/Member.js';

const router = express.Router();

// Mock data
const mockMembers = [
  {
    _id: '1',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '555-0001',
    sports: ['Football', 'Cricket'],
    joinDate: new Date('2023-01-15'),
    membershipStatus: 'Active'
  },
  {
    _id: '2',
    name: 'Sarah Smith',
    email: 'sarah.smith@email.com',
    phone: '555-0003',
    sports: ['Basketball', 'Volleyball'],
    joinDate: new Date('2023-03-20'),
    membershipStatus: 'Active'
  },
  {
    _id: '3',
    name: 'Michael Johnson',
    email: 'michael.j@email.com',
    phone: '555-0005',
    sports: ['Tennis', 'Badminton'],
    joinDate: new Date('2023-06-10'),
    membershipStatus: 'Active'
  }
];

// Get all members
router.get('/', async (req, res) => {
  try {
    try {
      const members = await Member.find();
      res.json(members);
    } catch (dbError) {
      console.log('Using mock data for members');
      res.json(mockMembers);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single member
router.get('/:id', async (req, res) => {
  try {
    try {
      const member = await Member.findById(req.params.id);
      if (!member) {
        return res.status(404).json({ message: 'Member not found' });
      }
      res.json(member);
    } catch (dbError) {
      const mockMember = mockMembers.find(m => m._id === req.params.id);
      if (!mockMember) {
        return res.status(404).json({ message: 'Member not found' });
      }
      res.json(mockMember);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create member
router.post('/', async (req, res) => {
  const member = new Member({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    sports: req.body.sports,
    address: req.body.address,
    city: req.body.city,
    state: req.body.state,
    zipCode: req.body.zipCode,
    emergencyContact: req.body.emergencyContact,
    emergencyPhone: req.body.emergencyPhone
  });

  try {
    try {
      const newMember = await member.save();
      res.status(201).json(newMember);
    } catch (dbError) {
      res.status(201).json({ 
        _id: Math.random().toString(), 
        ...req.body,
        message: 'Mock mode - not saved to database'
      });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update member
router.put('/:id', async (req, res) => {
  try {
    try {
      const member = await Member.findById(req.params.id);
      if (!member) {
        return res.status(404).json({ message: 'Member not found' });
      }

      if (req.body.name) member.name = req.body.name;
      if (req.body.email) member.email = req.body.email;
      if (req.body.phone) member.phone = req.body.phone;
      if (req.body.sports) member.sports = req.body.sports;
      if (req.body.membershipStatus) member.membershipStatus = req.body.membershipStatus;
      if (req.body.address) member.address = req.body.address;
      if (req.body.city) member.city = req.body.city;
      if (req.body.state) member.state = req.body.state;
      if (req.body.zipCode) member.zipCode = req.body.zipCode;
      if (req.body.emergencyContact) member.emergencyContact = req.body.emergencyContact;
      if (req.body.emergencyPhone) member.emergencyPhone = req.body.emergencyPhone;

      const updatedMember = await member.save();
      res.json(updatedMember);
    } catch (dbError) {
      const mockMember = mockMembers.find(m => m._id === req.params.id);
      if (!mockMember) {
        return res.status(404).json({ message: 'Member not found' });
      }
      res.json({ ...mockMember, ...req.body, message: 'Mock mode - not saved to database' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete member
router.delete('/:id', async (req, res) => {
  try {
    try {
      const member = await Member.findById(req.params.id);
      if (!member) {
        return res.status(404).json({ message: 'Member not found' });
      }

      await Member.deleteOne({ _id: req.params.id });
      res.json({ message: 'Member deleted successfully' });
    } catch (dbError) {
      res.json({ message: 'Member deleted (mock mode)' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
