import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-top container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <svg viewBox="0 0 24 24" width="28" height="28" className="sun-svg-footer">
              <circle cx="12" cy="12" r="5" fill="var(--accent-gold)" />
              <path
                d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
                stroke="var(--accent-gold)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="logo-text">Solaris</span>
          </Link>
          <p className="footer-description">
            Powering tomorrow with clean, smart, and premium solar engineering. Join the transition to energy independence.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-icon" aria-label="Twitter"><i className="fa-brands fa-x-twitter"></i></a>
            <a href="#" className="social-icon" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="#" className="social-icon" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="social-icon" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
          </div>
        </div>

        <div className="footer-links-group">
          <h3 className="footer-title">Navigation</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/calculator">ROI Calculator</Link></li>
            <li><Link to="/quote">Get a Quote</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h3 className="footer-title">Solar Tech</h3>
          <ul className="footer-links">
            <li><Link to="/services#residential">Premium PV Panels</Link></li>
            <li><Link to="/services#inverters">Smart Inverters</Link></li>
            <li><Link to="/services#storage">Battery Storage</Link></li>
            <li><Link to="/services#monitoring">Energy Monitoring</Link></li>
            <li><Link to="/services#commercial">Commercial Solar</Link></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h3 className="footer-title">Stay Energized</h3>
          <AnimatePresence mode="wait">
            {subscribed ? (
              <motion.div 
                key="subscribed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="newsletter-success-box glass-panel-india"
              >
                <i className="fa-solid fa-circle-check text-saffron"></i>
                <div className="success-txt-wrap">
                  <strong>Systems Linked</strong>
                  <span>Your email has been connected to our solar grid updates.</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="newsletter-text">Subscribe to receive regular tips on energy efficiency and clean tech.</p>
                <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="newsletter-input" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                  <button type="submit" className="btn btn-primary newsletter-btn" aria-label="Subscribe">
                    <i className="fa-solid fa-paper-plane"></i>
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container container">
          <p className="copyright">&copy; {currentYear} Solaris Inc. All rights reserved.</p>
          <div className="footer-policy-links">
            <a href="#">Privacy Policy</a>
            <span className="bullet">&bull;</span>
            <a href="#">Terms of Service</a>
            <span className="bullet">&bull;</span>
            <a href="#">Cookie settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
