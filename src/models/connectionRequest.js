const mongoose = require('mongoose');

const connectionRequestSchema = new mongoose.Schema(
    {
        fromUserId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        toUserId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        status: {
            type: String,
            required: true,
            enum: {
              values: ['ignore', 'accepted', 'rejected','interested'],
              message: '{VALUE} is not supported',
            }
        },
    },
    { timestamps: true }    

);
connectionRequestSchema.index({ fromUserId: 1, toUserId: 1 }, { unique: true });


connectionRequestSchema.pre('save', function () {
    const connectionRequest = this;

    if (
        connectionRequest.fromUserId.equals(
            connectionRequest.toUserId
        )
    ) {
        throw new Error(
            'fromUserId and toUserId cannot be the same'
        );
    }
});

const ConnectionRequest = mongoose.model('ConnectionRequest', connectionRequestSchema);

module.exports = ConnectionRequest;