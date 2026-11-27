const express = require('express');
const app = express();
const port = 7777;

// Middleware to parse JSON requests
// app.use(express.json());

// Sample route
app.use('/', (req, res) => {
  res.send('new World!');
});
app.use('/test', (req, res) => {
  res.send('test World!');
});
app.use('/hello', (req, res) => {
  res.send('Hello World!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 