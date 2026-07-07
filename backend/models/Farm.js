import mongoose from 'mongoose';

const farmSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: {
    lat: { type: Number },
    lng: { type: Number }
  },
  total_area: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Farm', farmSchema);
