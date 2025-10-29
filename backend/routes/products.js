const express = require('express');
const axios = require('axios');
const Product = require('../models/Product');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// GET /api/products - Fetch all products
router.get('/', async (req, res) => {
  try {
    let products = await Product.find().sort({ createdAt: -1 });
    
    // If no products in database, fetch from Fake Store API and seed
    if (products.length === 0) {
      console.log('No products found, seeding from Fake Store API...');
      await seedProductsFromFakeStore();
      products = await Product.find().sort({ createdAt: -1 });
    }

    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products',
      message: error.message
    });
  }
});

// GET /api/products/:id - Fetch single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch product',
      message: error.message
    });
  }
});

// POST /api/products - Create new product (admin only)
router.post('/', [
  body('name').trim().isLength({ min: 1 }).withMessage('Product name is required'),
  body('price').isNumeric().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('description').optional().trim(),
  body('category').optional().trim(),
  body('image').optional().isURL().withMessage('Image must be a valid URL')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { name, price, description, category, image, stock } = req.body;
    
    const product = new Product({
      id: Date.now(), // Simple ID generation
      name,
      price,
      description: description || '',
      category: category || 'general',
      image: image || '',
      stock: stock || 100
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create product',
      message: error.message
    });
  }
});

// Helper function to seed products from Fake Store API
async function seedProductsFromFakeStore() {
  try {
    const response = await axios.get(process.env.FAKE_STORE_API_URL + '/products?limit=10');
    const fakeProducts = response.data;

    for (const fakeProduct of fakeProducts) {
      const product = new Product({
        id: fakeProduct.id,
        name: fakeProduct.title,
        price: fakeProduct.price,
        description: fakeProduct.description,
        category: fakeProduct.category,
        image: fakeProduct.image,
        rating: {
          rate: fakeProduct.rating?.rate || 0,
          count: fakeProduct.rating?.count || 0
        },
        stock: Math.floor(Math.random() * 100) + 1 // Random stock between 1-100
      });

      await product.save();
    }

    console.log(`✅ Seeded ${fakeProducts.length} products from Fake Store API`);
  } catch (error) {
    console.error('Error seeding products from Fake Store API:', error);
    
    // Fallback: create some mock products
    const mockProducts = [
      {
        id: 1,
        name: 'Wireless Bluetooth Headphones',
        price: 99.99,
        description: 'High-quality wireless headphones with noise cancellation',
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        rating: { rate: 4.5, count: 120 },
        stock: 50
      },
      {
        id: 2,
        name: 'Smartphone Case',
        price: 24.99,
        description: 'Protective case for your smartphone',
        category: 'accessories',
        image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500',
        rating: { rate: 4.2, count: 89 },
        stock: 75
      },
      {
        id: 3,
        name: 'Coffee Maker',
        price: 149.99,
        description: 'Automatic coffee maker with timer',
        category: 'home',
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500',
        rating: { rate: 4.7, count: 203 },
        stock: 30
      },
      {
        id: 4,
        name: 'Running Shoes',
        price: 129.99,
        description: 'Comfortable running shoes for all terrains',
        category: 'sports',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        rating: { rate: 4.3, count: 156 },
        stock: 40
      },
      {
        id: 5,
        name: 'Laptop Stand',
        price: 49.99,
        description: 'Adjustable laptop stand for better ergonomics',
        category: 'office',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
        rating: { rate: 4.1, count: 67 },
        stock: 60
      }
    ];

    for (const mockProduct of mockProducts) {
      const product = new Product(mockProduct);
      await product.save();
    }

    console.log(`✅ Created ${mockProducts.length} mock products as fallback`);
  }
}

module.exports = router;
