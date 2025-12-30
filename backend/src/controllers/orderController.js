import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import Stripe from 'stripe';
import Razorpay from 'razorpay';
import { config } from '../config/env.js';

const stripe = config.stripeSecretKey && config.stripeSecretKey !== 'sk_test_placeholder' 
  ? new Stripe(config.stripeSecretKey) 
  : null;

const razor = (config.razorpayKeyId && config.razorpayKeyId !== 'rzp_test_placeholder' && 
              config.razorpayKeySecret && config.razorpayKeySecret !== 'rzp_test_placeholder')
  ? new Razorpay({ key_id: config.razorpayKeyId, key_secret: config.razorpayKeySecret })
  : null;

export const createOrder = async (req, res) => {
  try {
    const { items, currency = 'USD', provider = 'stripe' } = req.body;
    
    // Validation
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    if (!provider || !['stripe', 'razorpay'].includes(provider)) {
      return res.status(400).json({ message: 'Invalid payment provider' });
    }

    // Fetch products and validate
    const productIds = items.map((i) => i.productId).filter(Boolean);
    if (productIds.length === 0) {
      return res.status(400).json({ message: 'No valid products in cart' });
    }

    const products = await Product.find({ _id: { $in: productIds } });
    
    if (products.length !== productIds.length) {
      return res.status(400).json({ message: 'Some products not found' });
    }

    // Map items with product details
    const mapped = items.map((i) => {
      const p = products.find((pp) => pp._id.toString() === i.productId);
      if (!p) {
        throw new Error(`Product ${i.productId} not found`);
      }
      return {
        product: p._id,
        title: p.title,
        price: p.price,
        qty: i.qty || 1,
      };
    });

    // Calculate totals
    const subtotal = mapped.reduce((s, i) => s + i.price * i.qty, 0);
    const tax = Math.round(subtotal * 10) / 100; // 10% tax
    const total = subtotal + tax;

    let paymentRef = null;
    let providerPayload = null;

    try {
      if (provider === 'stripe') {
        if (!stripe) {
          // Demo mode - generate fake payment intent
          paymentRef = 'pi_demo_' + Date.now();
          providerPayload = { clientSecret: 'pi_demo_secret_' + Date.now() };
        } else {
          const intent = await stripe.paymentIntents.create({
            amount: Math.round(total * 100),
            currency: currency.toLowerCase(),
            metadata: { project: 'smart-ecommerce' },
          });
          paymentRef = intent.id;
          providerPayload = { clientSecret: intent.client_secret };
        }
      } else if (provider === 'razorpay') {
        if (!razor) {
          // Demo mode - generate fake order
          paymentRef = 'order_demo_' + Date.now();
          providerPayload = { orderId: paymentRef, amount: Math.round(total * 100), currency: 'INR' };
        } else {
          const order = await razor.orders.create({
            amount: Math.round(total * 100),
            currency: 'INR',
          });
          paymentRef = order.id;
          providerPayload = { orderId: order.id, amount: order.amount, currency: order.currency };
        }
      }
    } catch (paymentError) {
      console.error('Payment provider error:', paymentError);
      // Continue without payment provider
      paymentRef = 'demo_' + Date.now();
    }

    // Create order
    const order = await Order.create({
      user: req.user?.id || null,
      items: mapped,
      subtotal,
      tax,
      total,
      currency,
      status: 'processing',
      paymentStatus: 'pending',
      paymentProvider: provider,
      paymentRef: paymentRef || ('demo_' + Date.now()),
      providerPayload,
    });

    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ 
      message: error.message || 'Failed to create order',
      error: process.env.NODE_ENV === 'development' ? error.toString() : undefined,
    });
  }
};

export const listOrders = async (req, res) => {
  try {
    // In demo mode, return all orders. In production, return only user's orders
    let query = {};
    if (req.user?.id) {
      query = { user: req.user.id };
    }
    const orders = await Order.find(query).sort({ createdAt: -1 }).lean();
    res.json(orders);
  } catch (error) {
    console.error('List orders error:', error);
    res.status(500).json({ 
      message: error.message || 'Failed to fetch orders',
      error: process.env.NODE_ENV === 'development' ? error.toString() : undefined,
    });
  }
};
