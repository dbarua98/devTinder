const jwt = require('jsonwebtoken');
const User = require('../models/User');


const userAuth = async (req, res, next) => {
  const token = req.cookies.token; // Get the token from cookies
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, 'DEV@TINDER'); // Verify the token
    const user = await User.findById(decoded.userId); // Find the user by ID
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    req.user = user; // Attach the user object to the request for further use
    next(); // Proceed to the next middleware or route handler
  } catch (error) {
    console.error('Error verifying token:', error);
    res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = { userAuth };