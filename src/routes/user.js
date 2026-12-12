const express = require('express');
const userRouter = express.Router();
const { userAuth } = require('../middlewares/auth');
const ConnectionRequest = require('../models/connectionRequest');
const User = require('../models/user');
// get all the pending connection requests for the logged in user

userRouter.get('/user/requests', userAuth, async (req, res) => { 
    try {
    const loggedInUserId = req.user;
        const pendingRequests = await ConnectionRequest.find({ toUserId: loggedInUserId, status: 'interested' }).populate('fromUserId', ['firstName', 'lastName', 'email']);
        res.status(200).json({ pendingRequests });
    } catch (error) {
        console.error('Error fetching pending requests:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
})

userRouter.get('/user/connections', userAuth, async (req, res) => {
    try {
        const loggedInUserId = req.user;
        const acceptedConnections = await ConnectionRequest.find({
            $or: [
                { fromUserId: loggedInUserId, status: 'accepted' },
                { toUserId: loggedInUserId, status: 'accepted' }
            ]
        }).populate('fromUserId toUserId', ['firstName', 'lastName', 'email']);

         const data = acceptedConnections.map(connection => {
        if (connection.fromUserId._id.toString() === loggedInUserId.toString()) {
            return connection.toUserId;
        } else {
            return connection.fromUserId;
        }
    });

    res.status(200).json({ data });
    } catch (error) {
        console.error('Error fetching accepted connections:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


userRouter.get('/feed', userAuth, async (req, res) => {
    try {
        const loggedInUserId = req.user._id;

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        // Fetch all connection requests involving logged-in user
        const connectionRequests = await ConnectionRequest.find({
            $or: [
                { fromUserId: loggedInUserId },
                { toUserId: loggedInUserId }
            ]
        });

        // Filter out users who already have a connection request
        const hideUsers = connectionRequests.map(request => {
            return request.fromUserId.equals(loggedInUserId)
                ? request.toUserId
                : request.fromUserId;
        });

        // Fetch users except logged-in user and existing connections/requests
        const allUsers = await User.find({
            _id: {
                $nin: [...hideUsers, loggedInUserId]
            }
        })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            users: allUsers,
            page,
            limit
        });

    } catch (error) {
        console.error('Error fetching feed users:', error);
        res.status(500).json({
            error: error.message || 'Internal server error'
        });
    }
});



module.exports = userRouter;