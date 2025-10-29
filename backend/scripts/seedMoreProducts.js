const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' });

// Product Schema (inline for script)
const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  description: { type: String, default: '' },
  category: { type: String, default: 'general' },
  image: { type: String, default: '' },
  rating: {
    rate: { type: Number, default: 0, min: 0, max: 5 },
    count: { type: Number, default: 0, min: 0 }
  },
  stock: { type: Number, default: 0, min: 0 }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

// Comprehensive product list
const products = [
  // Electronics
  {
    id: 101,
    name: 'Apple MacBook Pro 16"',
    price: 2499.99,
    description: 'Powerful laptop with M2 Pro chip, 16GB RAM, 512GB SSD. Perfect for professionals and creators.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    rating: { rate: 4.8, count: 342 },
    stock: 25
  },
  {
    id: 102,
    name: 'Sony WH-1000XM5 Headphones',
    price: 399.99,
    description: 'Industry-leading noise canceling wireless headphones with premium sound quality.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500',
    rating: { rate: 4.7, count: 567 },
    stock: 45
  },
  {
    id: 103,
    name: 'Samsung 65" 4K Smart TV',
    price: 1299.99,
    description: 'Crystal clear 4K resolution with HDR support and smart TV features.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500',
    rating: { rate: 4.6, count: 289 },
    stock: 18
  },
  {
    id: 104,
    name: 'Canon EOS R6 Camera',
    price: 2499.00,
    description: 'Professional mirrorless camera with 20MP full-frame sensor and 4K video.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    rating: { rate: 4.9, count: 178 },
    stock: 12
  },
  {
    id: 105,
    name: 'iPad Pro 12.9"',
    price: 1099.99,
    description: 'Powerful tablet with M2 chip, Liquid Retina XDR display, and Apple Pencil support.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    rating: { rate: 4.8, count: 423 },
    stock: 35
  },
  {
    id: 106,
    name: 'Logitech MX Master 3S Mouse',
    price: 99.99,
    description: 'Advanced wireless mouse with ergonomic design and customizable buttons.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    rating: { rate: 4.7, count: 892 },
    stock: 67
  },
  {
    id: 107,
    name: 'Mechanical Gaming Keyboard RGB',
    price: 149.99,
    description: 'Premium mechanical keyboard with RGB lighting and Cherry MX switches.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500',
    rating: { rate: 4.5, count: 534 },
    stock: 42
  },
  {
    id: 108,
    name: 'Portable SSD 2TB',
    price: 199.99,
    description: 'Ultra-fast portable SSD with USB-C connectivity and rugged design.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    rating: { rate: 4.6, count: 267 },
    stock: 55
  },

  // Fashion & Clothing
  {
    id: 201,
    name: 'Classic Denim Jacket',
    price: 89.99,
    description: 'Timeless denim jacket with a comfortable fit. Perfect for any casual occasion.',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    rating: { rate: 4.4, count: 234 },
    stock: 78
  },
  {
    id: 202,
    name: 'Leather Crossbody Bag',
    price: 129.99,
    description: 'Genuine leather crossbody bag with adjustable strap and multiple compartments.',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500',
    rating: { rate: 4.6, count: 456 },
    stock: 34
  },
  {
    id: 203,
    name: 'Premium Cotton T-Shirt Pack',
    price: 49.99,
    description: 'Pack of 3 premium cotton t-shirts in assorted colors. Soft and breathable.',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    rating: { rate: 4.3, count: 678 },
    stock: 120
  },
  {
    id: 204,
    name: 'Slim Fit Chino Pants',
    price: 79.99,
    description: 'Modern slim-fit chino pants in versatile colors. Perfect for work or casual wear.',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500',
    rating: { rate: 4.5, count: 345 },
    stock: 62
  },
  {
    id: 205,
    name: 'Aviator Sunglasses',
    price: 159.99,
    description: 'Classic aviator sunglasses with UV protection and polarized lenses.',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500',
    rating: { rate: 4.7, count: 289 },
    stock: 48
  },
  {
    id: 206,
    name: 'Wool Blend Winter Coat',
    price: 249.99,
    description: 'Elegant wool blend coat with classic design. Warm and stylish for winter.',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500',
    rating: { rate: 4.8, count: 167 },
    stock: 28
  },

  // Home & Kitchen
  {
    id: 301,
    name: 'Stainless Steel Cookware Set',
    price: 299.99,
    description: '10-piece professional cookware set with non-stick coating and heat-resistant handles.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500',
    rating: { rate: 4.7, count: 423 },
    stock: 32
  },
  {
    id: 302,
    name: 'Robot Vacuum Cleaner',
    price: 399.99,
    description: 'Smart robot vacuum with mapping technology and automatic charging.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500',
    rating: { rate: 4.5, count: 567 },
    stock: 24
  },
  {
    id: 303,
    name: 'Memory Foam Pillow Set',
    price: 79.99,
    description: 'Set of 2 ergonomic memory foam pillows for better sleep and neck support.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500',
    rating: { rate: 4.6, count: 789 },
    stock: 95
  },
  {
    id: 304,
    name: 'LED Desk Lamp with USB',
    price: 49.99,
    description: 'Adjustable LED desk lamp with USB charging port and touch controls.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
    rating: { rate: 4.4, count: 345 },
    stock: 73
  },
  {
    id: 305,
    name: 'Air Purifier HEPA Filter',
    price: 199.99,
    description: 'Advanced air purifier with HEPA filter for cleaner, healthier air.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500',
    rating: { rate: 4.7, count: 234 },
    stock: 41
  },
  {
    id: 306,
    name: 'Bamboo Cutting Board Set',
    price: 39.99,
    description: 'Set of 3 eco-friendly bamboo cutting boards in different sizes.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=500',
    rating: { rate: 4.5, count: 456 },
    stock: 88
  },

  // Sports & Fitness
  {
    id: 401,
    name: 'Yoga Mat Premium Non-Slip',
    price: 49.99,
    description: 'Extra thick yoga mat with excellent grip and cushioning for all yoga styles.',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    rating: { rate: 4.6, count: 678 },
    stock: 125
  },
  {
    id: 402,
    name: 'Adjustable Dumbbell Set',
    price: 299.99,
    description: 'Space-saving adjustable dumbbells from 5-52.5 lbs per dumbbell.',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500',
    rating: { rate: 4.8, count: 345 },
    stock: 36
  },
  {
    id: 403,
    name: 'Resistance Bands Set',
    price: 29.99,
    description: 'Set of 5 resistance bands with different strength levels and carrying bag.',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500',
    rating: { rate: 4.5, count: 892 },
    stock: 156
  },
  {
    id: 404,
    name: 'Smart Fitness Watch',
    price: 249.99,
    description: 'Advanced fitness tracker with heart rate monitor, GPS, and sleep tracking.',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',
    rating: { rate: 4.7, count: 567 },
    stock: 58
  },
  {
    id: 405,
    name: 'Protein Shaker Bottle',
    price: 19.99,
    description: 'BPA-free shaker bottle with mixing ball and measurement markings.',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1622484211850-cc1f0c6b2b4e?w=500',
    rating: { rate: 4.4, count: 1234 },
    stock: 200
  },

  // Books & Media
  {
    id: 501,
    name: 'Kindle Paperwhite E-Reader',
    price: 139.99,
    description: 'Waterproof e-reader with 6.8" display and adjustable warm light.',
    category: 'books',
    image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=500',
    rating: { rate: 4.8, count: 1567 },
    stock: 67
  },
  {
    id: 502,
    name: 'Wireless Bluetooth Speaker',
    price: 79.99,
    description: 'Portable waterproof speaker with 360° sound and 12-hour battery life.',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    rating: { rate: 4.6, count: 789 },
    stock: 92
  },

  // Toys & Games
  {
    id: 601,
    name: 'LEGO Architecture Set',
    price: 89.99,
    description: 'Build iconic landmarks with this detailed LEGO architecture set.',
    category: 'toys',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500',
    rating: { rate: 4.9, count: 456 },
    stock: 43
  },
  {
    id: 602,
    name: 'Board Game Collection',
    price: 49.99,
    description: 'Classic board game collection for family game nights.',
    category: 'toys',
    image: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=500',
    rating: { rate: 4.7, count: 234 },
    stock: 68
  },

  // Beauty & Personal Care
  {
    id: 701,
    name: 'Electric Toothbrush Set',
    price: 89.99,
    description: 'Rechargeable electric toothbrush with 5 brushing modes and travel case.',
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500',
    rating: { rate: 4.6, count: 567 },
    stock: 84
  },
  {
    id: 702,
    name: 'Hair Dryer Professional',
    price: 129.99,
    description: 'Ionic hair dryer with multiple heat settings and concentrator nozzle.',
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500',
    rating: { rate: 4.5, count: 345 },
    stock: 52
  },
  {
    id: 703,
    name: 'Skincare Gift Set',
    price: 79.99,
    description: 'Complete skincare routine set with cleanser, toner, serum, and moisturizer.',
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500',
    rating: { rate: 4.7, count: 678 },
    stock: 96
  },

  // Office Supplies
  {
    id: 801,
    name: 'Ergonomic Office Chair',
    price: 349.99,
    description: 'Adjustable ergonomic chair with lumbar support and breathable mesh.',
    category: 'office',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500',
    rating: { rate: 4.7, count: 234 },
    stock: 28
  },
  {
    id: 802,
    name: 'Standing Desk Converter',
    price: 199.99,
    description: 'Adjustable standing desk converter for healthier work posture.',
    category: 'office',
    image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=500',
    rating: { rate: 4.6, count: 189 },
    stock: 34
  },
  {
    id: 803,
    name: 'Wireless Presenter Remote',
    price: 39.99,
    description: 'Wireless presentation remote with laser pointer and USB receiver.',
    category: 'office',
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500',
    rating: { rate: 4.5, count: 456 },
    stock: 73
  }
];

// Connect to MongoDB and seed products
async function seedProducts() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/vibecommerce';
    
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    console.log('🌱 Seeding products...');
    
    // Insert products, skip if they already exist
    let addedCount = 0;
    let skippedCount = 0;

    for (const productData of products) {
      const existingProduct = await Product.findOne({ id: productData.id });
      
      if (!existingProduct) {
        const product = new Product(productData);
        await product.save();
        addedCount++;
        console.log(`✅ Added: ${productData.name}`);
      } else {
        skippedCount++;
        console.log(`⏭️  Skipped (already exists): ${productData.name}`);
      }
    }

    console.log('\n📊 Summary:');
    console.log(`✅ Added: ${addedCount} products`);
    console.log(`⏭️  Skipped: ${skippedCount} products`);
    console.log(`📦 Total products in database: ${await Product.countDocuments()}`);
    
  } catch (error) {
    console.error('❌ Error seeding products:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 MongoDB connection closed');
    process.exit(0);
  }
}

// Run the seed function
seedProducts();
