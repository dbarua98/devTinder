const express = require('express');
const { connectDB } = require('./config/database'); // Import the database configuration
const User = require('./models/user');
const app = express();
const port = 7777;
const { validateSignupData } = require('./utils/validation');
const validator = require('validator');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const { userAuth } = require('./middlewares/auth'); // Import the userAuth middleware

// Middleware to parse cookies
app.use(cookieParser());

// Middleware to parse JSON request bodies

app.use(express.json());

app.post('/signup', async (req, res) => {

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

app.post('/login', async (req, res) => {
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

app.get('/profile', userAuth, async (req, res) => {


    try {
        const user = req.user; // Get the authenticated user from the request
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/user', userAuth, async (req, res) => {
    const userEmail = req.body.email; // Get the email from query parameters
    try {
        const users = await User.find({ email: userEmail }); // Find users with the specified email
        if (users.length === 0) {
            return res.status(404).json({ message: 'No users found with the specified email' });
        }
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/feed', userAuth, async (req, res) => {
    try {
        const feed = await User.find(); // Fetch all users for the feed
        res.json(feed);
    } catch (error) {
        console.error('Error fetching feed:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.delete('/user', userAuth, async (req, res) => {
    try {
        const userId = req.body.userId; // Get the user ID from the request body
        const user = await User.findByIdAndDelete((userId), { runValidators: true }); // Delete the user by ID
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.patch('/user/:userId', userAuth, async (req, res) => {
    try {
        const ALLOWED_UPDATE_FIELDS = ['firstName', 'lastName', 'password', 'age', 'gender', 'photoUrl', 'about', 'skills']; // Define allowed fields for update
        const userId = req.params?.userId; // Get the user ID from the request parameters
        const updateData = req.body.updateData; // Get the update data from the request body

        // Filter updateData to only include allowed fields
        const isAllowedUpdate = Object.keys(updateData).every((key) => ALLOWED_UPDATE_FIELDS.includes(key));

        if (!isAllowedUpdate) {
            return res.status(400).json({ message: 'Invalid update fields' });
        }

        const user = await User.findByIdAndUpdate(userId, updateData, { returnDocument: 'after', runValidators: true }); // Update the user by ID and return the updated document
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User updated successfully', user });
    } catch (error) {
        console.error('Error updating user:', error);

        res.status(500).json({
            error: error.message || 'Internal server error'
        });
    }
});

// Connect to the database and start the server 

connectDB().then(() => {
    // Start the server after successful database connection
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});