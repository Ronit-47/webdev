import React from 'react';
import BlogPostCard from "./BlogPostCard"; // Import the single reusable card

// --- Mock Data (for display purposes) ---
const myPostsData = [
  { _id: 'my-post-1', title: 'My Journey with the MERN Stack', content: 'Building a full-stack application with MongoDB, Express, React, and Node.js is a rewarding experience...', author: 'You', tags: ['mern', 'fullstack', 'react'] },
];

const MyBlogs = ({ setRoute }) => {
  return (
    <div>
      <div className="my-blogs-header">
        <h1 className="page-title">My Blog Posts</h1>
        <button
          onClick={() => setRoute('create-blog')}
          className="btn btn-primary"
        >
          + Add New Blog
        </button>
      </div>

      <div className="blog-grid">
        {myPostsData.map(post => (
          <BlogPostCard key={post._id} post={post} />
        ))}
        {myPostsData.length === 0 && <p>You haven't created any blogs yet.</p>}
      </div>
    </div>
  );
};

export default MyBlogs;

