import React, { useState } from 'react';
import './App.css'; // Import the complete CSS file

// Import your page components
import AllBlogs from './components/AllBlogs';
import MyBlogs from './components/MyBlogs';
import CreateBlog from './components/CreateBlog';

function App() {
  const [route, setRoute] = useState('all-blogs');

  // Function to decide which page to show
  const renderPage = () => {
    switch (route) {
      case 'all-blogs':
        return <AllBlogs setRoute={setRoute} />;
      case 'my-blogs':
        return <MyBlogs setRoute={setRoute} />;
      case 'create-blog':
        return <CreateBlog setRoute={setRoute} />;
      default:
        return <AllBlogs setRoute={setRoute} />;
    }
  };

  return (
    // This is the main container that gets centered by the CSS
    <div className="app-container">
      <nav className="navbar">
        {/* Logo */}
        <div className="nav-logo" onClick={() => setRoute('all-blogs')}>
          Blogify
        </div>
        {/* Container for the links */}
        <div className="nav-links">
          <span className="nav-link" onClick={() => setRoute('all-blogs')}>All Blogs</span>
          <span className="nav-link" onClick={() => setRoute('my-blogs')}>My Blogs</span>
          <span className="nav-link" onClick={() => setRoute('create-blog')}>Create Blog</span>
        </div>
      </nav>

      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;

