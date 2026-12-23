
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import authRoutes from './routes/authRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// Authentication routes
app.use('/api/auth', authRoutes);

// Health check
app.get('/api/health', (_req, res) =>
  res.json({ ok: true, service: 'LUSHE API' })
);

// Get products
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, sort = 'featured' } = req.query;
    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { type: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    let products = Product.find(query);

    if (sort === 'price-low') {
      products = products.sort({ price: 1 });
    } else if (sort === 'price-high') {
      products = products.sort({ price: -1 });
    } else {
      products = products.sort({ featured: -1, createdAt: -1 });
    }

    res.json(await products.limit(30));
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch products',
      error: error.message
    });
  }
});

// Get single product
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch {
    res.status(400).json({ message: 'Invalid product id' });
  }
});

// Start server
async function start() {
  if (!process.env.MONGODB_URI) {
    console.warn(
      'MONGODB_URI is missing. API will start, but database routes will fail.'
    );
  } else {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
  }

  app.listen(PORT, () =>
    console.log(`LUSHE API listening on http://localhost:${PORT}`)
  );
}

start().catch((error) => {
  console.error('Could not start API:', error.message);
  process.exit(1);
});
