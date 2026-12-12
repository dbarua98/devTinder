const express = require('express');
const requestRouter = express.Router();
const { userAuth } = require('../middlewares/auth');
const ConnectionRequest = require('../models/connectionRequest');
const User = require('../models/user');

requestRouter.post('/request/send/:status/:toUserId', userAuth, async (req, res) => {
    try {
        const fromUserId = req.user._id;
        const toUserId = req.params.toUserId;
        const status = req.params.status;

        // Check if the recipient exists
        const recipient = await User.findById(toUserId);
        if (!recipient) {
            return res.status(404).json({ error: 'Recipient not found' });
        }
        const allowedStatuses = ['ignore', 'interested'];
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status value' });
        }
// if there is an exiting connection request 

const existingConnectionRequest = await ConnectionRequest.findOne({
    $or: [
        { fromUserId: fromUserId, toUserId: toUserId },
        { fromUserId: toUserId, toUserId: fromUserId }
    ],
    status: { $in: ['ignore', 'interested'] } // Check for existing requests with 'ignore' or 'interested' status
});

if (existingConnectionRequest) {
    return res.status(400).json({ error: 'Connection request already exists' });
}

        // Create a new connection request
        const connectionRequest = new ConnectionRequest({
            fromUserId,
            toUserId,
            status
        });

      const data =  await connectionRequest.save();

        res.status(201).json({ message: `${req.user.firstName} is ${status} in ${recipient.firstName}'s requests`, data });
    } catch (error) {
        console.error('Error sending connection request:', error);
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
});

// create the review route for the connection request
// only the recipient of the request can review the request and change the status to accepted or rejected
// status should be 'interested' initially and then the recipient can change it to 'accepted' or 'rejected'
// request id should be valid 
requestRouter.post('/request/review/:requestId/:status', userAuth, async (req, res) => {
    try {
        const requestId = req.params.requestId;
        const status = req.params.status;



        // Check if the current user is the recipient of the request
        const connectionRequest = await ConnectionRequest.findOne({ _id: requestId, toUserId: req.user._id , status: 'interested' });
if (!connectionRequest) {
    return res.status(404).json({ error: 'Connection request not found or you are not authorized to review this request' });
}
      

        // Check if the status is valid
        const allowedStatuses = ['accepted', 'rejected'];
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status value' });
        }

        // Update the status of the connection request
        connectionRequest.status = status;
        await connectionRequest.save();

        res.status(200).json({ message: `Connection request has been ${status}` });
    } catch (error) {
        console.error('Error reviewing connection request:', error);
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
});

module.exports = requestRouter;