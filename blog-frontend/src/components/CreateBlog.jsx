import React, { useState } from 'react';

const CreateBlog = ({ setRoute }) => {
  // 1. Create state for each form field
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState('');
  const [tags, setTags] = useState('');

  // 2. Handle the form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create the blog object from our state
    const newBlog = {
      title,
      description,
      author,
      // Split the tags string into an array
      tags: tags.split(',').map(tag => tag.trim()),
    };

    try {
      // Send the data to the backend using a POST request
      const response = await fetch('http://localhost:5000/api/blogs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newBlog),
      });

      if (!response.ok) {
        throw new Error('Failed to create blog post');
      }

      // If successful, navigate to the 'all-blogs' page to see the new post
      setRoute('all-blogs');

    } catch (error) {
      console.error('Error:', error);
      alert('There was an error creating the blog. Please try again.');
    }
  };

  return (
    <div>
      <h1 className="page-title">Create a New Blog Post</h1>
      <form onSubmit={handleSubmit} className="blog-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            className="form-control"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tags (comma separated)</label>
          <input
            type="text"
            id="tags"
            className="form-control"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => setRoute('my-blogs')} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Publish
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBlog;

