const adminAuth = (req, res, next) => {
  // Check if the user is an admin
  const token = 'xyz'; // Example token, replace with your logic
  const isAdmin = token === 'xyz'; // Example check, replace with your logic

  if (isAdmin) {
    next(); // User is an admin, proceed to the next middleware
  } else {
    res.status(401).send('Access denied. Admins only.');
  }
};

const userAuth = (req, res, next) => {
  // Check if the user is authenticated
  const token = 'abc'; // Example token, replace with your logic
  const isAuthenticated = token === 'abc'; // Example check, replace with your logic

  if (isAuthenticated) {
    next(); // User is authenticated, proceed to the next middleware
  } else {
    res.status(401).send('Access denied. Please log in.');
  }
};

module.exports = {adminAuth, userAuth};