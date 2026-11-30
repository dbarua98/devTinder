const express = require('express');
const app = express();
const port = 7777;

const { adminAuth ,userAuth} = require('./middlewares/auth');

app.use("/user", userAuth)
app.use("/admin", adminAuth)


app.post('/user/login', (req, res) => {
  // Handle user login logic here
  res.send('User login endpoint');
});

app.get('/user/data', (req, res) => {
  // Handle user data retrieval logic here
  res.send('User data endpoint');
});

app.get('/admin/getAllData', (req, res) => {
    try {
         // Handle admin data retrieval logic here
  throw new Error('Intentional error for testing'); // Example of throwing an error
  res.send('Admin data endpoint');
    }  
    catch (error) {
    console.error('Error occurred while retrieving admin data:', error);
    res.status(500).send('An error occurred while retrieving admin data.');
  }
 
});

app.get('/admin/deleteUser', (req, res) => {
  // Handle admin user deletion logic here
  res.send('Admin delete user endpoint');
});
app.use('/',(err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong! Please try again later.');
});
// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 