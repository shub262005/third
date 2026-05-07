import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-container">
        <a href="/" className="navbar-logo" id="navbar-logo">
          <span className="logo-icon">◆</span>
          <span className="logo-text">DevPulse</span>
        </a>

        <div className={`navbar-links ${menuOpen ? "active" : ""}`} id="navbar-links">
          <a href="#" className="nav-link active">Home</a>
          <a href="#" className="nav-link">Articles</a>
          <a href="#" className="nav-link">Categories</a>
          <a href="#" className="nav-link">About</a>
        </div>

        <div className="navbar-actions">
          <button className="search-btn" id="search-btn" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </button>
          <button className="subscribe-btn" id="subscribe-btn">Subscribe</button>
          <button
            className={`hamburger ${menuOpen ? "active" : ""}`}
            id="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
