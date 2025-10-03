// 1. Import mongoose, which we need to create our schema and model.
const mongoose = require('mongoose');

// 2. Define the Schema (the blueprint for a blog post).
const blogSchema = new mongoose.Schema(
  {
    // A blog post must have a title, which is a string of text.
    // 'required: true' means that you cannot create a blog post without a title.
    title: {
      type: String,
      required: true,
    },
    // The main content of the blog.
    description: {
      type: String,
      required: true,
    },
    // The author of the blog post.
    author: {
      type: String,
      required: true,
    },
    // Tags for the blog post, which will be an array of strings.
    // e.g., ['react', 'development', 'node']
    tags: {
      type: [String],
    },
  },
  {
    // 3. Options: Add timestamps.
    // This is a magical feature! Mongoose will automatically add two fields for us:
    // 'createdAt' and 'updatedAt'. This is incredibly useful.
    timestamps: true,
  }
);

// 4. Create and Export the Model.
// We are telling mongoose to create a model named 'Blog' based on the blogSchema.
// Mongoose will automatically create a collection in MongoDB named 'blogs' (plural and lowercase).
// We export it so our controllers can use this model to interact with the database.
module.exports = mongoose.model('Blog', blogSchema);
