
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';

// 50 Products
const catalog = [
  ['Nova Wireless Headphones', 'Electronics'],
  ['Pulse Smart Watch', 'Electronics'],
  ['Aero Bluetooth Speaker', 'Electronics'],
  ['Ultra HD Monitor', 'Electronics'],
  ['Mechanical Keyboard', 'Electronics'],
  ['Ergo Wireless Mouse', 'Electronics'],
  ['Portable SSD 1TB', 'Electronics'],
  ['USB-C Hub 8-in-1', 'Electronics'],
  ['Noise Cancel Earbuds', 'Electronics'],
  ['1080p Webcam', 'Electronics'],

  ['Classic Cotton T-Shirt', 'Fashion'],
  ['Everyday Hoodie', 'Fashion'],
  ['Slim Fit Jeans', 'Fashion'],
  ['Running Sneakers', 'Fashion'],
  ['Canvas Backpack', 'Fashion'],
  ['Minimal Leather Wallet', 'Fashion'],
  ['Polarized Sunglasses', 'Fashion'],
  ['Analog Wrist Watch', 'Fashion'],
  ['Linen Casual Shirt', 'Fashion'],
  ['Lightweight Jacket', 'Fashion'],

  ['Ceramic Coffee Mug', 'Home'],
  ['Ambient Desk Lamp', 'Home'],
  ['Soft Throw Blanket', 'Home'],
  ['Insulated Water Bottle', 'Home'],
  ['Premium Bedsheet Set', 'Home'],
  ['Aroma Diffuser', 'Home'],
  ['Nonstick Cookware Set', 'Home'],
  ['Wooden Serving Tray', 'Home'],
  ['Indoor Planter', 'Home'],
  ['Wall Art Print', 'Home'],

  ['Daily Planner', 'Stationery'],
  ['Hardcover Notebook', 'Stationery'],
  ['Gel Pen Set', 'Stationery'],
  ['Desk Organizer', 'Stationery'],
  ['Art Sketchbook', 'Stationery'],

  ['Yoga Mat Pro', 'Fitness'],
  ['Adjustable Dumbbell', 'Fitness'],
  ['Resistance Bands Set', 'Fitness'],
  ['Insulated Gym Shaker', 'Fitness'],
  ['Foam Roller', 'Fitness'],

  ['Vitamin Organizer', 'Lifestyle'],
  ['Travel Neck Pillow', 'Lifestyle'],
  ['Compact Umbrella', 'Lifestyle'],
  ['Reusable Tote Bag', 'Lifestyle'],
  ['Digital Kitchen Scale', 'Home'],

  ['Phone Stand Aluminum', 'Electronics'],
  ['Laptop Sleeve 15-inch', 'Accessories'],
  ['Fast Charging Cable', 'Electronics'],
  ['Travel Organizer Kit', 'Lifestyle'],
  ['Premium Desk Mat', 'Accessories']
];

// Product-specific image URLs
const productImages = {
  'Nova Wireless Headphones':
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900',

  'Pulse Smart Watch':
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900',

  'Aero Bluetooth Speaker':
    'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900',

  'Ultra HD Monitor':
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900',

  'Mechanical Keyboard':
    'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900',

  'Ergo Wireless Mouse':
    'https://images.unsplash.com/photo-1527814050087-3793815479db?w=900',

  'Portable SSD 1TB':
    'https://images.unsplash.com/photo-1597872200969-2b65d0d6f5a1?w=900',

  'USB-C Hub 8-in-1':
    'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=900',

  'Noise Cancel Earbuds':
    'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=900',

  '1080p Webcam':
    'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=900',

  'Classic Cotton T-Shirt':
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900',

  'Everyday Hoodie':
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900',

  'Slim Fit Jeans':
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=900',

  'Running Sneakers':
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900',

  'Canvas Backpack':
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900',

  'Minimal Leather Wallet':
    'https://images.unsplash.com/photo-1627123424574-724758594e93?w=900',

  'Polarized Sunglasses':
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900',

  'Analog Wrist Watch':
    'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900',

  'Linen Casual Shirt':
    'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900',

  'Lightweight Jacket':
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900',

  'Ceramic Coffee Mug':
    'https://images.unsplash.com/photo-1514228742587-6b1558f1e4c1?w=900',

  'Ambient Desk Lamp':
    'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900',

  'Soft Throw Blanket':
    'https://images.unsplash.com/photo-1600369671236-8507f5c5b1b3?w=900',

  'Insulated Water Bottle':
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900',

  'Premium Bedsheet Set':
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900',

  'Aroma Diffuser':
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900',

  'Nonstick Cookware Set':
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=900',

  'Wooden Serving Tray':
    'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=900',

  'Indoor Planter':
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900',

  'Wall Art Print':
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900',

  'Daily Planner':
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=900',

  'Hardcover Notebook':
    'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=900',

  'Gel Pen Set':
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900',

  'Desk Organizer':
    'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=900',

  'Art Sketchbook':
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900',

  'Yoga Mat Pro':
    'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=900',

  'Adjustable Dumbbell':
    'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900',

  'Resistance Bands Set':
    'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=900',

  'Insulated Gym Shaker':
    'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=900',

  'Foam Roller':
    'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=900',

  'Vitamin Organizer':
    'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=900',

  'Travel Neck Pillow':
    'https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=900',

  'Compact Umbrella':
    'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=900',

  'Reusable Tote Bag':
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=900',

  'Digital Kitchen Scale':
    'https://images.unsplash.com/photo-1517663400266-0251440c45dc?w=900',

  'Phone Stand Aluminum':
    'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=900',

  'Laptop Sleeve 15-inch':
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900',

  'Fast Charging Cable':
    'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=900',

  'Travel Organizer Kit':
    'https://images.unsplash.com/photo-1553531384-411a247ccd73?w=900',

  'Premium Desk Mat':
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900'
};

async function seed() {
  try {
    await connectDB();

    console.log('MongoDB connected successfully');

    // Demo Admin
    const adminHash = await bcrypt.hash('Admin@12345', 12);

    await User.updateOne(
      { email: 'admin@demo.com' },
      {
        $set: {
          name: 'Demo Admin',
          password: adminHash,
          role: 'admin'
        }
      },
      { upsert: true }
    );

    // Demo Customer
    const userHash = await bcrypt.hash('User@12345', 12);

    await User.updateOne(
      { email: 'user@demo.com' },
      {
        $set: {
          name: 'Demo Customer',
          password: userHash,
          role: 'customer'
        }
      },
      { upsert: true }
    );

    // Seed all products
    for (let i = 0; i < catalog.length; i++) {
      const [name, category] = catalog[i];

      const slug = name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

      const image = productImages[name];

      if (!image) {
        throw new Error(`Image URL missing for: ${name}`);
      }

      await Product.updateOne(
        { name },
        {
          $set: {
            name,
            slug,
            category,
            description: `${name} — thoughtfully selected for everyday quality, comfort and value.`,
            price: 499 + ((i * 317) % 9500),
            stock: 12 + (i % 30),
            featured: i < 8,
            image
          }
        },
        { upsert: true }
      );

      console.log(`Updated: ${name}`);
    }

    // Verify counts
    const userCount = await User.countDocuments();
    const productCount = await Product.countDocuments();

    console.log('\n-------------------------------');
    console.log('SEED COMPLETED SUCCESSFULLY');
    console.log('Users:', userCount);
    console.log('Products:', productCount);
    console.log('-------------------------------');

  } catch (error) {
    console.error('SEED ERROR:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
