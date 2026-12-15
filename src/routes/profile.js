const express = require('express');
const { validateEditProfileData } = require('../utils/validation');
const User = require('../models/user');


const profileRouter = express.Router();
const { userAuth } = require('../middlewares/auth')
profileRouter.get('/profile/view', userAuth, async (req, res) => {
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

profileRouter.patch('/profile/edit', userAuth, async (req, res) => {

    try {
        if(!validateEditProfileData(req)) {
            return res.status(400).json({ error: 'Invalid fields in request body' });
        }
        const user = req.user; // Get the authenticated user from the request
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const userId = user._id; // Get the user's ID from the authenticated user
        const updatedData = req.body; // Get the updated data from the request body

        // Update the user's profile in the database
        const updatedUser = await User.findByIdAndUpdate(userId, updatedData, { new: true });

        res.json({ message: `${user.firstName} ${user.lastName}'s profile updated successfully`, user: updatedUser });
    } catch (error) {
        console.error('Error updating user profile:', error);
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
});

module.exports = profileRouter;