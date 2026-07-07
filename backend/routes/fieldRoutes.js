import express from 'express';
import Field from '../models/Field.js';

const router = express.Router();

// GET /api/v1/fields
router.get('/', async (req, res) => {
  try {
    const fields = await Field.find({}).populate('farm', 'name');
    res.json(fields);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/v1/fields
router.post('/', async (req, res) => {
  try {
    const field = new Field(req.body);
    const createdField = await field.save();
    res.status(201).json(createdField);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
