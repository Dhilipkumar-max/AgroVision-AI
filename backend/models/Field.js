import mongoose from 'mongoose';

const fieldSchema = new mongoose.Schema({
  farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm', required: true },
  name: { type: String, required: true },
  current_crop: { type: String, required: true },
  planting_date: { type: Date },
  area: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Field', fieldSchema);
