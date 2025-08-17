import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">Video Aggregator</Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/filter">Filter</Link></li>
        <li><Link to="/actors">Models</Link></li>
        <li><Link to="/add-video">Add Video</Link></li>
        <li><Link to="/add-model">Add Model</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;