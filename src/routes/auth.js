const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const validator = require('validator');
const authRouter = express.Router();
const { validateSignupData } = require('../utils/validation');



authRouter.post('/signup', async (req, res) => {

    // Validate the signup data
    try {
        validateSignupData(req);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
    const { firstName, lastName, email, password, age, gender } = req.body;


    // Encrypt the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new User Instance
    try {

        // Create a new user instance
        const newUser = new User({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            age,
            gender
        });

        // Save the user to the database
        await newUser.save();

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error('Error updating user:', error);

        res.status(500).json({
            error: error.message || 'Internal server error'
        });
    }
});

authRouter.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const validEmail = validator.isEmail(email);
    if (!validEmail) {
        return res.status(400).json({ message: 'Invalid email format' });
    }

    if (!password) {
        return res.status(400).json({ message: 'Password is required' });
    }

    try {
        // Find the user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'Invalid credentials' });
        }

        // Compare the provided password with the hashed password in the database
        const isPasswordValid = await user.validatePassword(password);
        // const token = jwt.sign({ userId: user._id }, 'DEV@TINDER', { expiresIn: '1h' }); // Generate a JWT token
        const token = await user.getJWT(); // Use the getJWT method to generate a JWT token
        res.cookie('token', token, { httpOnly: true, maxAge: 3600000 }); // Set the token in an HTTP-only cookie
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        res.json({ message: 'Login successful', user });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

authRouter.post('/logout', (req, res) => {
    res.cookie('token', '', { httpOnly: true, expires: new Date(0) }); // Clear the token cookie
    res.json({ message: 'Logout successful' });
});

module.exports = authRouter;