import mongoose from 'mongoose';
import { config } from '../config/env.js';
import { connectDB } from '../config/db.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';

const run = async () => {
  await connectDB();
  await Category.deleteMany({});
  await Product.deleteMany({});

  const cats = await Category.insertMany([
    { name: 'Electronics', slug: 'electronics' },
    { name: 'Fashion', slug: 'fashion' },
    { name: 'Home & Kitchen', slug: 'home-kitchen' },
    { name: 'Sports & Outdoors', slug: 'sports-outdoors' },
    { name: 'Books & Media', slug: 'books-media' },
    { name: 'Beauty & Personal Care', slug: 'beauty-care' },
  ]);

  const [electronics, fashion, home, sports, books, beauty] = cats;

  await Product.insertMany([
    // Electronics
    {
      title: 'Wireless Noise-Cancelling Headphones',
      description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and studio-quality sound',
      price: 299.99,
      category: electronics._id,
      stock: 45,
      images: [{ url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop', alt: 'Wireless Headphones' }],
      rating: 4.7,
      numReviews: 342,
    },
    {
      title: 'Smart Fitness Watch',
      description: 'Track your fitness goals with heart rate monitoring, GPS, sleep tracking, and 50+ sport modes',
      price: 249.00,
      category: electronics._id,
      stock: 80,
      images: [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop', alt: 'Smartwatch' }],
      rating: 4.5,
      numReviews: 256,
    },
    {
      title: '4K Ultra HD Action Camera',
      description: 'Waterproof action camera with 4K video, image stabilization, and wireless connectivity',
      price: 199.99,
      category: electronics._id,
      stock: 35,
      images: [{ url: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=600&fit=crop', alt: 'Action Camera' }],
      rating: 4.6,
      numReviews: 189,
    },
    {
      title: 'Wireless Mechanical Keyboard',
      description: 'RGB backlit mechanical keyboard with custom switches, wireless connectivity, and programmable keys',
      price: 149.99,
      category: electronics._id,
      stock: 60,
      images: [{ url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=600&fit=crop', alt: 'Mechanical Keyboard' }],
      rating: 4.8,
      numReviews: 412,
    },
    {
      title: 'Portable Bluetooth Speaker',
      description: '360° sound, 24-hour battery, waterproof design perfect for outdoor adventures',
      price: 89.99,
      category: electronics._id,
      stock: 120,
      images: [{ url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop', alt: 'Bluetooth Speaker' }],
      rating: 4.4,
      numReviews: 178,
    },

    // Fashion
    {
      title: 'Classic Denim Jacket',
      description: 'Timeless denim jacket with premium wash, comfortable fit, and durable construction',
      price: 79.99,
      category: fashion._id,
      stock: 150,
      images: [{ url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop', alt: 'Denim Jacket' }],
      rating: 4.3,
      numReviews: 95,
    },
    {
      title: 'Premium Leather Backpack',
      description: 'Handcrafted genuine leather backpack with laptop compartment and multiple pockets',
      price: 159.99,
      category: fashion._id,
      stock: 45,
      images: [{ url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop', alt: 'Leather Backpack' }],
      rating: 4.9,
      numReviews: 234,
    },
    {
      title: 'Designer Sunglasses',
      description: 'UV protection polarized lenses with stylish frames and premium build quality',
      price: 129.99,
      category: fashion._id,
      stock: 85,
      images: [{ url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop', alt: 'Sunglasses' }],
      rating: 4.5,
      numReviews: 167,
    },
    {
      title: 'Running Sneakers',
      description: 'Lightweight athletic shoes with cushioned sole, breathable mesh, and ergonomic design',
      price: 119.99,
      category: fashion._id,
      stock: 200,
      images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop', alt: 'Running Shoes' }],
      rating: 4.6,
      numReviews: 523,
    },

    // Home & Kitchen
    {
      title: 'Smart Coffee Maker',
      description: 'Programmable coffee machine with app control, auto-brew timer, and thermal carafe',
      price: 129.00,
      category: home._id,
      stock: 70,
      images: [{ url: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&h=600&fit=crop', alt: 'Coffee Maker' }],
      rating: 4.4,
      numReviews: 198,
    },
    {
      title: 'Stainless Steel Cookware Set',
      description: '10-piece professional cookware set with non-stick coating and heat-resistant handles',
      price: 199.99,
      category: home._id,
      stock: 40,
      images: [{ url: 'https://images.unsplash.com/photo-1584990347449-39b4aa7c2dd9?w=600&h=600&fit=crop', alt: 'Cookware Set' }],
      rating: 4.7,
      numReviews: 145,
    },
    {
      title: 'Modern Table Lamp',
      description: 'LED desk lamp with adjustable brightness, USB charging port, and minimalist design',
      price: 49.99,
      category: home._id,
      stock: 110,
      images: [{ url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=600&fit=crop', alt: 'Table Lamp' }],
      rating: 4.5,
      numReviews: 287,
    },
    {
      title: 'Luxury Bed Sheets Set',
      description: 'Egyptian cotton bed sheets, ultra-soft, breathable, and wrinkle-resistant (Queen size)',
      price: 89.99,
      category: home._id,
      stock: 95,
      images: [{ url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=600&fit=crop', alt: 'Bed Sheets' }],
      rating: 4.8,
      numReviews: 412,
    },

    // Sports & Outdoors
    {
      title: 'Yoga Mat with Carrying Strap',
      description: 'Extra thick non-slip yoga mat, eco-friendly material, perfect for all yoga styles',
      price: 39.99,
      category: sports._id,
      stock: 180,
      images: [{ url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop', alt: 'Yoga Mat' }],
      rating: 4.6,
      numReviews: 356,
    },
    {
      title: 'Adjustable Dumbbell Set',
      description: 'Space-saving adjustable dumbbells, 5-52.5 lbs per hand, with quick-select dial',
      price: 299.99,
      category: sports._id,
      stock: 30,
      images: [{ url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&h=600&fit=crop', alt: 'Dumbbells' }],
      rating: 4.9,
      numReviews: 521,
    },
    {
      title: 'Camping Tent (4-Person)',
      description: 'Waterproof family tent with easy setup, ventilation windows, and spacious interior',
      price: 189.99,
      category: sports._id,
      stock: 25,
      images: [{ url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=600&fit=crop', alt: 'Camping Tent' }],
      rating: 4.5,
      numReviews: 143,
    },
    {
      title: 'Mountain Bike',
      description: '21-speed mountain bike with aluminum frame, dual disc brakes, and suspension fork',
      price: 449.99,
      category: sports._id,
      stock: 15,
      images: [{ url: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=600&h=600&fit=crop', alt: 'Mountain Bike' }],
      rating: 4.7,
      numReviews: 289,
    },

    // Books & Media
    {
      title: 'Bestselling Fiction Novel',
      description: 'Award-winning contemporary fiction, perfect for book clubs and leisure reading',
      price: 24.99,
      category: books._id,
      stock: 250,
      images: [{ url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=600&fit=crop', alt: 'Fiction Book' }],
      rating: 4.6,
      numReviews: 892,
    },
    {
      title: 'Professional Photography Guide',
      description: 'Comprehensive guide to DSLR photography, from basics to advanced techniques',
      price: 34.99,
      category: books._id,
      stock: 120,
      images: [{ url: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&h=600&fit=crop', alt: 'Photography Book' }],
      rating: 4.8,
      numReviews: 445,
    },
    {
      title: 'Wireless Earbuds',
      description: 'True wireless earbuds with noise cancellation, 8-hour battery, and premium sound',
      price: 129.99,
      category: electronics._id,
      stock: 150,
      images: [{ url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop', alt: 'Wireless Earbuds' }],
      rating: 4.5,
      numReviews: 678,
    },

    // Beauty & Personal Care
    {
      title: 'Luxury Skincare Set',
      description: 'Complete skincare routine with cleanser, toner, serum, and moisturizer for glowing skin',
      price: 89.99,
      category: beauty._id,
      stock: 75,
      images: [{ url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop', alt: 'Skincare Set' }],
      rating: 4.7,
      numReviews: 567,
    },
    {
      title: 'Professional Hair Dryer',
      description: 'Ionic hair dryer with multiple heat settings, cool shot button, and concentrator nozzle',
      price: 79.99,
      category: beauty._id,
      stock: 90,
      images: [{ url: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=600&h=600&fit=crop', alt: 'Hair Dryer' }],
      rating: 4.6,
      numReviews: 234,
    },
    {
      title: 'Electric Toothbrush',
      description: 'Rechargeable sonic toothbrush with 5 modes, pressure sensor, and travel case',
      price: 99.99,
      category: beauty._id,
      stock: 120,
      images: [{ url: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=600&h=600&fit=crop', alt: 'Electric Toothbrush' }],
      rating: 4.8,
      numReviews: 789,
    },
    {
      title: 'Aromatherapy Diffuser',
      description: 'Ultrasonic essential oil diffuser with LED lights, timer, and whisper-quiet operation',
      price: 44.99,
      category: beauty._id,
      stock: 140,
      images: [{ url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=600&fit=crop', alt: 'Aromatherapy Diffuser' }],
      rating: 4.5,
      numReviews: 423,
    },
  ]);

  console.log('Seed complete');
  await mongoose.connection.close();
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
