import React from 'react';

// This is the single, reusable component for displaying a blog post.
// It includes checks to prevent crashes if data is missing.
const BlogPostCard = ({ post }) => {
  // If post data doesn't exist yet, return nothing. This prevents the error.
  if (!post) {
    return null;
  }

  // Provide default values for each piece of data
  const {
    title = 'Untitled Post',
    author = 'Unknown Author',
    description= 'No content available for this post.',
    tags = []
  } = post;

  return (
    <div className="blog-card">
      <h2 className="blog-card-title">{title}</h2>
      <p className="blog-card-author">by {author}</p>
      {/* Ensure content is treated as a string before slicing */}
      <p className="blog-card-description">{String(description).substring(0, 150)}...</p>
      <div className="blog-card-tags">
        {/* Check if tags is an array before mapping */}
        {Array.isArray(tags) && tags.map((tag, index) => (
          <span key={index} className="tag">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BlogPostCard;

