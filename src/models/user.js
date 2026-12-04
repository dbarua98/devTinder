const mongoose = require('mongoose');
const validator = require('validator');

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
        validate(value) {
            if (!validator.isEmail(value)) {
                throw new Error('Invalid email address');
            }
        }
    },
    password: {
        type: String,
        required: true,
        validate(value) {
            if(validator.isStrongPassword(value, { minLength: 8, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1 })) {
                return true;
            } else {
                throw new Error('Password must be at least 8 characters long and contain at least one lowercase letter, one uppercase letter, one number, and one symbol');
            }
        }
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
        default: '',
        validate(value) {
            if (value && !validator.isURL(value)) {
                throw new Error('Invalid URL for photo');
            }
        }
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