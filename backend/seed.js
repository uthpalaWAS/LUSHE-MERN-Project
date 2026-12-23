import 'dotenv/config';
import mongoose from 'mongoose';
import Product from './models/Product.js';
const products = [
  {
    "name": "Velvet Matte Lipstick",
    "category": "Lips",
    "type": "Lipstick",
    "price": 18,
    "shade": "Rosewood",
    "description": "A thoughtfully designed lipstick in rosewood for your everyday beauty ritual.",
    "image": "/products/velvet-matte-lipstick.png",
    "featured": true,
    "stock": 12,
    "tags": [
      "lipstick",
      "rose",
      "nude"
    ]
  },
  {
    "name": "Satin Lipstick",
    "category": "Lips",
    "type": "Lipstick",
    "price": 17,
    "shade": "Soft Fig",
    "description": "A thoughtfully designed lipstick in soft fig for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "featured": true,
    "stock": 13,
    "tags": [
      "lipstick",
      "satin"
    ]
  },
  {
    "name": "Lip Gloss",
    "category": "Lips",
    "type": "Gloss",
    "price": 15,
    "shade": "Honey Glaze",
    "description": "A thoughtfully designed gloss in honey glaze for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 14,
    "tags": [
      "gloss",
      "shine"
    ]
  },
  {
    "name": "Lip Liner",
    "category": "Lips",
    "type": "Liner",
    "price": 12,
    "shade": "Cocoa",
    "description": "A thoughtfully designed liner in cocoa for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 15,
    "tags": [
      "liner",
      "brown"
    ]
  },
  {
    "name": "Tinted Lip Balm",
    "category": "Lips",
    "type": "Balm",
    "price": 14,
    "shade": "Petal",
    "description": "A thoughtfully designed balm in petal for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 16,
    "tags": [
      "balm",
      "tinted"
    ]
  },
  {
    "name": "Liquid Lip Colour",
    "category": "Lips",
    "type": "Liquid lipstick",
    "price": 19,
    "shade": "Mocha Muse",
    "description": "A thoughtfully designed liquid lipstick in mocha muse for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 17,
    "tags": [
      "liquid",
      "matte"
    ]
  },
  {
    "name": "Cream Blush",
    "category": "Face",
    "type": "Blush",
    "price": 22,
    "shade": "Dusty Rose",
    "description": "A thoughtfully designed blush in dusty rose for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "featured": true,
    "stock": 18,
    "tags": [
      "blush",
      "cream"
    ]
  },
  {
    "name": "Soft Powder Blush",
    "category": "Face",
    "type": "Blush",
    "price": 20,
    "shade": "Warm Peach",
    "description": "A thoughtfully designed blush in warm peach for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 19,
    "tags": [
      "blush",
      "powder"
    ]
  },
  {
    "name": "Skin Tint Foundation",
    "category": "Face",
    "type": "Foundation",
    "price": 32,
    "shade": "N2 Neutral",
    "description": "A thoughtfully designed foundation in n2 neutral for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "featured": true,
    "stock": 20,
    "tags": [
      "foundation",
      "skin",
      "tint"
    ]
  },
  {
    "name": "Radiant Foundation",
    "category": "Face",
    "type": "Foundation",
    "price": 36,
    "shade": "W3 Warm",
    "description": "A thoughtfully designed foundation in w3 warm for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "featured": true,
    "stock": 21,
    "tags": [
      "foundation",
      "radiant"
    ]
  },
  {
    "name": "Full Cover Foundation",
    "category": "Face",
    "type": "Foundation",
    "price": 34,
    "shade": "C4 Cool",
    "description": "A thoughtfully designed foundation in c4 cool for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 22,
    "tags": [
      "foundation",
      "coverage"
    ]
  },
  {
    "name": "Concealer",
    "category": "Face",
    "type": "Concealer",
    "price": 24,
    "shade": "Medium Beige",
    "description": "A thoughtfully designed concealer in medium beige for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 23,
    "tags": [
      "concealer"
    ]
  },
  {
    "name": "Setting Powder",
    "category": "Face",
    "type": "Powder",
    "price": 25,
    "shade": "Translucent",
    "description": "A thoughtfully designed powder in translucent for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 24,
    "tags": [
      "powder",
      "setting"
    ]
  },
  {
    "name": "Bronzing Powder",
    "category": "Face",
    "type": "Bronzer",
    "price": 23,
    "shade": "Soft Tan",
    "description": "A thoughtfully designed bronzer in soft tan for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 25,
    "tags": [
      "bronzer"
    ]
  },
  {
    "name": "Cream Highlighter",
    "category": "Face",
    "type": "Highlighter",
    "price": 21,
    "shade": "Champagne",
    "description": "A thoughtfully designed highlighter in champagne for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 26,
    "tags": [
      "highlighter",
      "glow"
    ]
  },
  {
    "name": "Contour Stick",
    "category": "Face",
    "type": "Contour",
    "price": 26,
    "shade": "Sculpt",
    "description": "A thoughtfully designed contour in sculpt for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 27,
    "tags": [
      "contour"
    ]
  },
  {
    "name": "Primer",
    "category": "Face",
    "type": "Primer",
    "price": 28,
    "shade": "Silky Veil",
    "description": "A thoughtfully designed primer in silky veil for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 28,
    "tags": [
      "primer"
    ]
  },
  {
    "name": "Makeup Setting Mist",
    "category": "Face",
    "type": "Setting spray",
    "price": 27,
    "shade": "Dew Finish",
    "description": "A thoughtfully designed setting spray in dew finish for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 29,
    "tags": [
      "setting",
      "spray"
    ]
  },
  {
    "name": "Lengthening Mascara",
    "category": "Eyes",
    "type": "Mascara",
    "price": 19,
    "shade": "Black",
    "description": "A thoughtfully designed mascara in black for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "featured": true,
    "stock": 12,
    "tags": [
      "mascara"
    ]
  },
  {
    "name": "Volume Mascara",
    "category": "Eyes",
    "type": "Mascara",
    "price": 21,
    "shade": "Deep Brown",
    "description": "A thoughtfully designed mascara in deep brown for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 13,
    "tags": [
      "mascara"
    ]
  },
  {
    "name": "Liquid Eyeliner",
    "category": "Eyes",
    "type": "Eyeliner",
    "price": 16,
    "shade": "Ink",
    "description": "A thoughtfully designed eyeliner in ink for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 14,
    "tags": [
      "eyeliner"
    ]
  },
  {
    "name": "Brow Definer",
    "category": "Eyes",
    "type": "Brow pencil",
    "price": 14,
    "shade": "Ash Brown",
    "description": "A thoughtfully designed brow pencil in ash brown for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 15,
    "tags": [
      "brow"
    ]
  },
  {
    "name": "Neutral Eyeshadow Palette",
    "category": "Eyes",
    "type": "Eyeshadow",
    "price": 38,
    "shade": "Nude Edit",
    "description": "A thoughtfully designed eyeshadow in nude edit for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "featured": true,
    "stock": 16,
    "tags": [
      "palette",
      "eyeshadow"
    ]
  },
  {
    "name": "Smoky Eyeshadow Palette",
    "category": "Eyes",
    "type": "Eyeshadow",
    "price": 42,
    "shade": "After Hours",
    "description": "A thoughtfully designed eyeshadow in after hours for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 17,
    "tags": [
      "palette",
      "smoky"
    ]
  },
  {
    "name": "Shimmer Single Shadow",
    "category": "Eyes",
    "type": "Eyeshadow",
    "price": 13,
    "shade": "Copper Glow",
    "description": "A thoughtfully designed eyeshadow in copper glow for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 18,
    "tags": [
      "shadow",
      "shimmer"
    ]
  },
  {
    "name": "Everyday Face Set",
    "category": "Sets",
    "type": "Makeup set",
    "price": 58,
    "shade": "Everyday",
    "description": "A thoughtfully designed makeup set in everyday for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "featured": true,
    "stock": 19,
    "tags": [
      "bundle",
      "set"
    ]
  },
  {
    "name": "Lip Essentials Set",
    "category": "Sets",
    "type": "Makeup set",
    "price": 39,
    "shade": "Nude Trio",
    "description": "A thoughtfully designed makeup set in nude trio for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 20,
    "tags": [
      "lip",
      "set"
    ]
  },
  {
    "name": "Glow Edit Set",
    "category": "Sets",
    "type": "Makeup set",
    "price": 64,
    "shade": "Radiance",
    "description": "A thoughtfully designed makeup set in radiance for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 21,
    "tags": [
      "glow",
      "set"
    ]
  },
  {
    "name": "Mini Makeup Set",
    "category": "Sets",
    "type": "Makeup set",
    "price": 29,
    "shade": "Travel",
    "description": "A thoughtfully designed makeup set in travel for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 22,
    "tags": [
      "mini",
      "set"
    ]
  },
  {
    "name": "Brush Duo",
    "category": "Sets",
    "type": "Brush set",
    "price": 18,
    "shade": "Soft Touch",
    "description": "A thoughtfully designed brush set in soft touch for your everyday beauty ritual.",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "featured": false,
    "stock": 23,
    "tags": [
      "brush",
      "tools"
    ]
  }
];
if (!process.env.MONGODB_URI) { console.error('Set MONGODB_URI in .env first'); process.exit(1); }
await mongoose.connect(process.env.MONGODB_URI);
await Product.deleteMany({});
await Product.insertMany(products);
console.log(`Seeded exactly ${products.length} products.`);
await mongoose.disconnect();
