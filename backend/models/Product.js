
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Lips', 'Face', 'Eyes', 'Sets'] },
  type: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  description: { type: String, default: '' },
  image: { type: String, required: true },
  shade: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  stock: { type: Number, default: 20, min: 0 },
  tags: [{ type: String }]
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
