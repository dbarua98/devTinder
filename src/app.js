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
  // Handle admin data retrieval logic here
  res.send('Admin data endpoint');
});

app.get('/admin/deleteUser', (req, res) => {
  // Handle admin user deletion logic here
  res.send('Admin delete user endpoint');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 