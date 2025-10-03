// --- 1. Imports ---
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const blogRoutes = require('./routes/blogRoutes'); // We need to import our routes

// --- 2. Initialization ---
dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// --- 3. Middleware ---
app.use(cors());
app.use(express.json());

// --- 4. Routes ---
app.get("/", (req, res) => {
    res.json({ message: "Hello from the Blogify backend!" });
});

// THIS IS THE CRUCIAL CHANGE:
// We are now telling our app to use the 'blogRoutes' file
// for any URL that starts with '/api/blogs'.
app.use('/api/blogs', blogRoutes);

// And we have DELETED the old mock data route that was here.

// --- 5. Start the Server ---
app.listen(PORT, () => {
    console.log(`Server is running successfully on port ${PORT}`);
});

