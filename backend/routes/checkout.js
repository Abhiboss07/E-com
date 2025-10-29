const express = require('express');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// POST /api/checkout - Process checkout
router.post('/', [
  body('customer.name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('customer.email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('cartItems').isArray({ min: 1 }).withMessage('Cart must contain at least one item')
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

    const { customer, cartItems, paymentMethod = 'card', paymentDetails = {} } = req.body;
    const sessionId = req.headers['x-session-id'] || 'default-session';

    // Log checkout request for debugging
    console.log('Checkout request received:', {
      paymentMethod,
      customerName: customer?.name,
      itemCount: cartItems?.length,
      hasPaymentDetails: !!paymentDetails
    });

    // Validate cart items
    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Cart is empty'
      });
    }

    // Verify all products exist and calculate total
    let subtotal = 0;
    const validatedItems = [];

    for (const item of cartItems) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(400).json({
          success: false,
          error: `Product with ID ${item.productId} not found`
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          error: `Insufficient stock for ${product.name}`,
          message: `Only ${product.stock} items available`
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      validatedItems.push({
        productId: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price
      });
    }

    // Calculate total with tax
    let total = subtotal * 1.08; // Add 8% tax
    
    // Add COD charges if applicable
    if (paymentMethod === 'cod') {
      total += 50; // COD charges
    }

    // Create order
    const orderData = {
      customer: {
        name: customer.name,
        email: customer.email
      },
      items: validatedItems,
      total: Math.round(total * 100) / 100, // Round to 2 decimal places
      status: 'pending',
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      paymentMethod: paymentMethod,
      paymentDetails: {
        upiId: paymentDetails.upiId || null,
        transactionId: paymentMethod !== 'cod' ? `TXN-${Date.now()}` : null
      }
    };

    console.log('Creating order with data:', {
      ...orderData,
      itemCount: orderData.items.length
    });

    const order = new Order(orderData);
    await order.save();
    
    console.log('Order created successfully:', order.orderId);

    // Update product stock
    for (const item of validatedItems) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } }
      );
    }

    // Clear the cart
    const cart = await Cart.findOne({ sessionId });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    // Generate receipt
    const receipt = {
      orderId: order.orderId,
      customer: order.customer,
      items: order.items,
      total: order.total,
      timestamp: order.createdAt,
      status: order.status,
      paymentStatus: order.paymentStatus
    };

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: receipt
    });

  } catch (error) {
    console.error('Error processing checkout:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      paymentMethod: req.body.paymentMethod
    });
    res.status(500).json({
      success: false,
      error: 'Failed to process checkout',
      message: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// GET /api/checkout/orders - Get order history (for demo purposes)
router.get('/orders', async (req, res) => {
  try {
    const { email } = req.query;
    
    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email parameter is required'
      });
    }

    const orders = await Order.find({ 'customer.email': email })
      .populate('items.productId')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch orders',
      message: error.message
    });
  }
});

// GET /api/checkout/orders/:orderId - Get specific order
router.get('/orders/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    
    const order = await Order.findOne({ orderId })
      .populate('items.productId');

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch order',
      message: error.message
    });
  }
});

module.exports = router;
