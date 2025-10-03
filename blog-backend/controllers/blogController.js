// 1. Import our Blog model.
const Blog = require('../models/blogModel');

// @desc    Get all blogs
// @route   GET /api/blogs
const getBlogs = async (req, res) => {
  try {
    // Find all documents in the 'blogs' collection and sort by newest first.
    const blogs = await Blog.find({}).sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Create a new blog
// @route   POST /api/blogs
const createBlog = async (req, res) => {
  try {
    // Get the data for the new blog from the request body.
    const { title, description, author, tags } = req.body;
    const newBlog = await Blog.create({
      title,
      description,
      author,
      tags,
    });
    res.status(201).json(newBlog);
  } catch (error) {
    res.status(400).json({ message: "Error creating blog", error: error.message });
  }
};

// 2. Export our functions so the router can use them.
module.exports = {
  getBlogs,
  createBlog,
};

