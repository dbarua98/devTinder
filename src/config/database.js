const mongoose = require('mongoose');

const connectDB = async () => {
    const dbURI = process.env.DB_CONNECTION_SECRET;
  try {

    if (!dbURI) {
        throw new Error('DB_CONNECTION_SECRET is not set in .env');
    }

    await mongoose.connect(dbURI);
    console.log('Connected to MongoDB');}catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1); // Exit the process with failure
  }
};

module.exports = { connectDB };