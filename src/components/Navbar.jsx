import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        <NavLink to="/" className="navbar-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" width="28" height="28" className="sun-svg">
              <circle cx="12" cy="12" r="5" fill="var(--accent-gold)" />
              <path
                d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
                stroke="var(--accent-gold)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="logo-text">Solaris</span>
        </NavLink>

        <div className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
        </div>

        <div className={`navbar-menu-wrapper ${isOpen ? 'active' : ''}`}>
          <ul className="navbar-menu">
            <li className="navbar-item">
              <NavLink 
                to="/" 
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                end
              >
                Home
              </NavLink>
            </li>
            <li className="navbar-item">
              <NavLink 
                to="/about" 
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              >
                About
              </NavLink>
            </li>
            <li className="navbar-item">
              <NavLink 
                to="/services" 
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              >
                Services
              </NavLink>
            </li>
            <li className="navbar-item">
              <NavLink 
                to="/calculator" 
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              >
                Calculator
              </NavLink>
            </li>
          </ul>

          <div className="navbar-cta">
            <NavLink to="/quote" className="btn btn-primary nav-btn">
              Get Quote <i className="fa-solid fa-arrow-right"></i>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
