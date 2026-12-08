const express = require('express');
const requestRouter = express.Router();
const { userAuth } = require('../middlewares/auth');
const User = require('../models/User');

requestRouter.post('/sendConnectionRequest', userAuth, async (req, res) => {
    // const { recipientId } = req.body;
    // const senderId = req.user._id; // Get the authenticated user's ID from the request

    try {
        console.log('Request body:', req.body);
        // Check if the recipient exists
        
    } catch (error) {
        console.error('Error sending connection request:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = requestRouter;