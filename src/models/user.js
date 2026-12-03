const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true,
        validate: {
            validator: function (value) {
                return value >= 18;
            },
            message: 'Age must be 18 or older'
        }
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        required: true
    },
    photoUrl: {
        type: String,
        default: ''
    },
    about: {
        type: String,
        default: ''
    },
    skills: {
        type: [String],
        default: []
    },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;