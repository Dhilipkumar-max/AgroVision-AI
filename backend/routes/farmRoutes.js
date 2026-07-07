import express from 'express';
import Farm from '../models/Farm.js';

const router = express.Router();

// GET /api/v1/farms
router.get('/', async (req, res) => {
  try {
    const farms = await Farm.find({});
    res.json(farms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/v1/farms
router.post('/', async (req, res) => {
  try {
    const farm = new Farm(req.body);
    const createdFarm = await farm.save();
    res.status(201).json(createdFarm);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
