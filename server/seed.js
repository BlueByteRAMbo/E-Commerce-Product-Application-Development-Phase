const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const bcrypt = require('bcryptjs');

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/carthub');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@carthub.com',
      password: 'admin123', 
      isAdmin: true,
    });

    await adminUser.save();

    const products = [
      {
        name: 'Classic Leather Chair',
        imageUrls: [
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
          'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80'
        ],
        category: 'Home',
        price: 299.99,
        description: 'A comfortable and stylish classic leather chair for your living room.',
        stock: 10,
      },
      {
        name: 'Ceramic Coffee Mug',
        imageUrls: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80'],
        category: 'Home',
        price: 15.00,
        description: 'Handcrafted ceramic mug, perfect for your morning brew.',
        stock: 50,
      },
      {
        name: 'Wireless Noise-Cancelling Headphones',
        imageUrls: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
          'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80'
        ],
        category: 'Electronics',
        price: 199.99,
        description: 'Premium sound quality with active noise cancellation.',
        stock: 25,
      },
      {
        name: 'Minimalist Mechanical Keyboard',
        imageUrls: ['https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80'],
        category: 'Electronics',
        price: 129.50,
        description: 'Sleek mechanical keyboard with tactile switches.',
        stock: 15,
      },
      {
        name: 'Cotton Blend T-Shirt',
        imageUrls: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'],
        category: 'Apparel',
        price: 24.99,
        description: 'Soft, breathable cotton blend t-shirt for everyday wear.',
        stock: 100,
      },
      {
        name: 'Denim Jacket',
        imageUrls: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'],
        category: 'Apparel',
        price: 89.99,
        description: 'Classic denim jacket that never goes out of style.',
        stock: 30,
      },
      {
        name: 'Smart Watch Series 7',
        imageUrls: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80'],
        category: 'Electronics',
        price: 349.00,
        description: 'Track your fitness and stay connected with this smart watch.',
        stock: 12,
      },
      {
        name: 'Linen Throw Pillow',
        imageUrls: ['https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?w=800&q=80'],
        category: 'Home',
        price: 35.00,
        description: 'Add a touch of comfort and style to your sofa with this linen pillow.',
        stock: 40,
      },
      {
        name: 'Running Sneakers',
        imageUrls: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'],
        category: 'Apparel',
        price: 119.99,
        description: 'Lightweight running shoes designed for speed and comfort.',
        stock: 45,
      },
      {
        name: 'Portable Bluetooth Speaker',
        imageUrls: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80'],
        category: 'Electronics',
        price: 59.99,
        description: 'Take your music anywhere with this waterproof portable speaker.',
        stock: 60,
      },
      {
        name: 'Wooden Coffee Table',
        imageUrls: ['https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80'],
        category: 'Home',
        price: 149.00,
        description: 'Solid wood coffee table with a modern minimalist design.',
        stock: 8,
      },
      {
        name: 'Winter Beanie',
        imageUrls: ['https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80'],
        category: 'Apparel',
        price: 18.50,
        description: 'Keep warm during the winter with this cozy knit beanie.',
        stock: 80,
      }
    ];

    await Product.insertMany(products);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
