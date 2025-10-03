import React, { useState, useEffect } from 'react';
import BlogPostCard from './BlogPostCard';

const AllBlogs = () => {
  // 1. Create state variables
  const [blogs, setBlogs] = useState([]); // To hold the array of blogs
  const [loading, setLoading] = useState(true); // To show a loading message
  const [error, setError] = useState(null); // To show an error message

  // 2. Fetch data from the backend when the component loads
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        // This is the "phone call" to your backend kitchen
        const response = await fetch('http://localhost:5000/api/blogs');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setBlogs(data); // Save the fetched blogs in state
      } catch (err) {
        setError(err.message); // Save any error message
      } finally {
        setLoading(false); // Stop showing the loading message
      }
    };

    fetchBlogs();
  }, []); // The empty array [] means this effect runs only once

  // 3. Render content based on the state
  if (loading) {
    return <p className="loading-message">Loading blogs...</p>;
  }

  if (error) {
    return <p className="error-message">Error: {error}</p>;
  }

  return (
    <div className="allblogs-container">
      <h1 className="page-title">All Blog Posts</h1>
      <div className="blog-grid">
        {blogs.length > 0 ? (
          blogs.map(blog => (
            // Use the real _id from MongoDB as the key
            <BlogPostCard key={blog._id} post={blog} />
          ))
        ) : (
          <p>No blog posts have been created yet. Be the first!</p>
        )}
      </div>
    </div>
  );
};

export default AllBlogs;

