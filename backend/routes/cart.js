const express = require('express');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Helper function to get or create cart
async function getOrCreateCart(sessionId) {
  let cart = await Cart.findOne({ sessionId });
  
  if (!cart) {
    cart = new Cart({ sessionId });
    await cart.save();
  }
  
  return cart;
}

// GET /api/cart - Get cart contents
router.get('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || 'default-session';
    const cart = await getOrCreateCart(sessionId);
    
    // Populate product details
    await cart.populate('items.productId');
    
    res.json({
      success: true,
      data: {
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount
      }
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch cart',
      message: error.message
    });
  }
});

// POST /api/cart - Add item to cart
router.post('/', [
  body('productId').isMongoId().withMessage('Valid product ID is required'),
  body('quantity').isInt({ min: 1, max: 99 }).withMessage('Quantity must be between 1 and 99')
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

    const { productId, quantity } = req.body;
    const sessionId = req.headers['x-session-id'] || 'default-session';

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Check stock availability
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock',
        message: `Only ${product.stock} items available`
      });
    }

    const cart = await getOrCreateCart(sessionId);
    
    // Check if item already exists in cart
    const existingItem = cart.items.find(item => 
      item.productId.toString() === productId
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += quantity;
      
      // Check stock again for updated quantity
      if (product.stock < existingItem.quantity) {
        return res.status(400).json({
          success: false,
          error: 'Insufficient stock',
          message: `Only ${product.stock} items available`
        });
      }
    } else {
      // Add new item
      cart.items.push({
        productId,
        quantity,
        price: product.price
      });
    }

    await cart.save();
    await cart.populate('items.productId');

    res.json({
      success: true,
      message: 'Item added to cart successfully',
      data: {
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount
      }
    });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add item to cart',
      message: error.message
    });
  }
});

// PUT /api/cart/:productId - Update item quantity
router.put('/:productId', [
  body('quantity').isInt({ min: 1, max: 99 }).withMessage('Quantity must be between 1 and 99')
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

    const { productId } = req.params;
    const { quantity } = req.body;
    const sessionId = req.headers['x-session-id'] || 'default-session';

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Check stock availability
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock',
        message: `Only ${product.stock} items available`
      });
    }

    const cart = await getOrCreateCart(sessionId);
    const item = cart.items.find(item => 
      item.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Item not found in cart'
      });
    }

    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.productId');

    res.json({
      success: true,
      message: 'Item quantity updated successfully',
      data: {
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount
      }
    });
  } catch (error) {
    console.error('Error updating cart item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update cart item',
      message: error.message
    });
  }
});

// DELETE /api/cart/:productId - Remove item from cart
router.delete('/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const sessionId = req.headers['x-session-id'] || 'default-session';

    const cart = await getOrCreateCart(sessionId);
    const itemIndex = cart.items.findIndex(item => 
      item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Item not found in cart'
      });
    }

    cart.items.splice(itemIndex, 1);
    await cart.save();
    await cart.populate('items.productId');

    res.json({
      success: true,
      message: 'Item removed from cart successfully',
      data: {
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount
      }
    });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to remove item from cart',
      message: error.message
    });
  }
});

// DELETE /api/cart - Clear entire cart
router.delete('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || 'default-session';
    const cart = await getOrCreateCart(sessionId);
    
    cart.items = [];
    await cart.save();

    res.json({
      success: true,
      message: 'Cart cleared successfully',
      data: {
        items: [],
        total: 0,
        itemCount: 0
      }
    });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to clear cart',
      message: error.message
    });
  }
});

module.exports = router;
