const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sports-platform');
    
    console.log('Connected to MongoDB');

    // Check if admin exists
    const adminExists = await User.findOne({ email: 'admin@sai.gov.in' });
    
    if (adminExists) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    // Create admin user
    const admin = await User.create({
      name: 'SAI Admin',
      email: 'admin@sai.gov.in',
      password: 'admin123',
      role: 'admin',
      profile: {
        age: 30,
        gender: 'other',
        location: 'New Delhi',
        state: 'Delhi',
        phone: '1800-000-0000'
      }
    });

    console.log('✅ Admin user created successfully');
    console.log('Email: admin@sai.gov.in');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
