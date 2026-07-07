import express from 'express';
import MarketplaceListing from '../models/MarketplaceListing.js';

const router = express.Router();

// GET /api/v1/marketplace
router.get('/', async (req, res) => {
  try {
    const listings = await MarketplaceListing.find({ status: 'active' }).populate('field', 'name current_crop').populate('seller', 'name');
    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/v1/marketplace
router.post('/', async (req, res) => {
  try {
    const listing = new MarketplaceListing(req.body);
    const createdListing = await listing.save();
    res.status(201).json(createdListing);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST /api/v1/marketplace/predict-yield
// Simulates the Python AI prediction for crop yield
router.post('/predict-yield', async (req, res) => {
  try {
    const { crop_type, area, historical_diseases } = req.body;
    // Mocking an AI prediction response
    const predicted_tons = (area * 3.5) - (historical_diseases * 0.2);
    res.json({
      crop_type,
      predicted_yield_tons: predicted_tons > 0 ? predicted_tons.toFixed(2) : 0,
      confidence: 0.88
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
