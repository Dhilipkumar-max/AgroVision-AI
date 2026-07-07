import express from 'express';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // In production, hash the password using bcrypt
    const user = new User({ name, email, password_hash: password });
    await user.save();
    res.status(201).json({ message: 'User created successfully', token: 'mock-jwt-token-123' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && user.password_hash === password) {
      res.json({ token: 'mock-jwt-token-123', user: { id: user._id, name: user.name, role: user.role } });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
