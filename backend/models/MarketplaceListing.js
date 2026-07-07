import mongoose from 'mongoose';

const marketplaceListingSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  field: { type: mongoose.Schema.Types.ObjectId, ref: 'Field', required: true },
  crop_type: { type: String, required: true },
  predicted_yield_tons: { type: Number, required: true },
  price_per_ton: { type: Number, required: true },
  estimated_harvest_date: { type: Date, required: true },
  status: { type: String, enum: ['active', 'sold', 'cancelled'], default: 'active' },
  description: { type: String }
}, { timestamps: true });

export default mongoose.model('MarketplaceListing', marketplaceListingSchema);
