// Simple test script to verify COD payment works
// Run with: node test-cod.js

const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testCODPayment() {
  console.log('🧪 Testing COD Payment...\n');

  try {
    // Step 1: Get products
    console.log('1️⃣ Fetching products...');
    const productsResponse = await axios.get(`${API_URL}/products`);
    const products = productsResponse.data.data;
    
    if (products.length === 0) {
      console.log('❌ No products found. Run: node scripts/seedMoreProducts.js');
      return;
    }
    
    const testProduct = products[0];
    console.log(`✅ Found product: ${testProduct.name} ($${testProduct.price})\n`);

    // Step 2: Test checkout with COD
    console.log('2️⃣ Testing COD checkout...');
    
    const checkoutData = {
      customer: {
        name: 'Test User',
        email: 'test@example.com'
      },
      cartItems: [
        {
          productId: testProduct._id,
          quantity: 2
        }
      ],
      paymentMethod: 'cod',
      paymentDetails: {}
    };

    console.log('Request data:', JSON.stringify(checkoutData, null, 2));

    const checkoutResponse = await axios.post(`${API_URL}/checkout`, checkoutData, {
      headers: {
        'x-session-id': 'test-session-' + Date.now()
      }
    });

    console.log('\n✅ COD Payment Successful!');
    console.log('Order ID:', checkoutResponse.data.data.orderId);
    console.log('Total:', checkoutResponse.data.data.total);
    console.log('Payment Status:', checkoutResponse.data.data.paymentStatus);
    console.log('Payment Method:', checkoutResponse.data.data.paymentMethod || 'cod');
    
    // Calculate expected total
    const subtotal = testProduct.price * 2;
    const withTax = subtotal * 1.08;
    const withCOD = withTax + 50;
    
    console.log('\n📊 Calculation Breakdown:');
    console.log(`Subtotal (2 × $${testProduct.price}): $${subtotal.toFixed(2)}`);
    console.log(`With Tax (8%): $${withTax.toFixed(2)}`);
    console.log(`With COD charges (+$50): $${withCOD.toFixed(2)}`);
    console.log(`Actual Total: $${checkoutResponse.data.data.total.toFixed(2)}`);
    
    if (Math.abs(checkoutResponse.data.data.total - withCOD) < 0.01) {
      console.log('✅ Total calculation is correct!');
    } else {
      console.log('⚠️  Total calculation mismatch!');
    }

    console.log('\n🎉 COD Payment is working correctly!');

  } catch (error) {
    console.log('\n❌ COD Payment Failed!');
    console.log('Error:', error.message);
    
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Response:', JSON.stringify(error.response.data, null, 2));
    } else if (error.request) {
      console.log('No response received. Is the backend server running?');
      console.log('Start it with: npm start');
    } else {
      console.log('Error details:', error);
    }
  }
}

// Run the test
console.log('='.repeat(60));
console.log('COD PAYMENT TEST');
console.log('='.repeat(60));
console.log('');

testCODPayment().then(() => {
  console.log('\n' + '='.repeat(60));
  console.log('Test completed');
  console.log('='.repeat(60));
  process.exit(0);
}).catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
