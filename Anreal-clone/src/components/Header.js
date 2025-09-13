import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import '../styles/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setIsSearchOpen } = useApp();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src="/images/logo.png" alt="StreamFlix" />
        </Link>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/sports">Sports</Link>
          <Link to="/kids">Kids</Link>
        </nav>
        
        <div className="header-actions">
          <button 
            className="search-btn"
            onClick={() => setIsSearchOpen(true)}
          >
            <i className="fas fa-search"></i>
          </button>
          <button className="subscribe-btn">SUBSCRIBE</button>
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;