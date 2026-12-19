const express = require('express');
const { connectDB } = require('./config/database'); // Import the database configuration
const app = express();
const port = 7777;
const cookieParser = require('cookie-parser');
const cors = require('cors');
// Middleware to parse cookies
app.use(cookieParser());
require('dotenv').config(); // Load environment variables from .env file

// Middleware to parse JSON request bodies
app.use(cors({
    origin: 'http://localhost:5173', // Replace with your frontend URL
    credentials: true
}));
app.use(express.json());

const authRouter = require('./routes/auth');
const profileRouter = require('./routes/profile');
const requestRouter = require('./routes/requests');
const userRouter = require('./routes/user');

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);


// Connect to the database and start the server 

connectDB().then(() => {
    // Start the server after successful database connection
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});