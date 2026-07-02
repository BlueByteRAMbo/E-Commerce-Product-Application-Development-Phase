const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const productRoutes = require('./routes/products.js');
const authRoutes = require('./routes/auth.js');

dotenv.config();

const app = express();


app.use(express.json());


const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
};
app.use(cors(corsOptions));


app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);


app.get('/', (req, res) => {
  res.send('CartHub API is running...');
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

const PORT = process.env.PORT || 5000;


const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.log('No MONGO_URI found in env. Will try to connect anyway if testing locally, but it might fail.');
    }
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/carthub');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
