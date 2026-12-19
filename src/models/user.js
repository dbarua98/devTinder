const mongoose = require('mongoose');
const validator = require('validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');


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
            if (validator.isStrongPassword(value, { minLength: 8, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1 })) {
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



userSchema.methods.getJWT = async function () {
    const token = jwt.sign({ userId: this._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    return token;
};

userSchema.methods.validatePassword = async function (password) {
    const isMatch = await bcrypt.compare(password, this.password);
    return isMatch;
};
const User = mongoose.models.User || mongoose.model('User', userSchema);


module.exports = User;