const mongoose = require('mongoose');
const dbURI = 'mongodb+srv://chandler9341_db_user:345svJ7dSuVtRjZw@nodejs.rlnpe0e.mongodb.net/devTinder'; // Replace with your MongoDB connection string

const connectDB = () => {
    return mongoose.connect(dbURI)
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch((error) => {
            console.error('Error connecting to MongoDB:', error);
        });
};

module.exports = { connectDB };