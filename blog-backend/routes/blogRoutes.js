const express = require('express');
const router = express.Router();

// Import our controller functions.
const { getBlogs, createBlog } = require('../controllers/blogController');

// When a GET request comes to the base path ('/'), use the getBlogs function.
router.get('/', getBlogs);

// When a POST request comes to the base path ('/'), use the createBlog function.
router.post('/', createBlog);

module.exports = router;

