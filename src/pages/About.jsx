import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './About.css';

// Importing generated images
import heroFarmImg from '../assets/utility_solar_farm.png';
import founderImg from '../assets/indian_founder_ceo.png';
import cofounderImg from '../assets/indian_cofounder_architect.png';

const About = () => {
  return (
    <div className="about-page-premium">
      
      {/* 1. Cinematic Hero Section */}
      <section className="about-hero-cinematic">
        <div className="about-hero-bg">
          <img src={heroFarmImg} alt="Massive Solar Farm in India" className="about-hero-img" />
          <div className="about-hero-overlay"></div>
        </div>
        
        <div className="about-hero-content container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="section-tag-india text-saffron">Our Mission</span>
            <h1 className="about-title-massive">
              Accelerating Bharat's <br />
              Transition to <span className="text-gradient-saffron">Sustainable Energy</span>.
            </h1>
          </motion.div>
        </div>
      </section>

      {/* 2. The Mission (Editorial Layout) */}
      <section className="about-editorial-section container">
        <motion.div 
          className="editorial-mission-grid"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="mission-text-large">
            We are engineering the infrastructure required to power a billion lives without compromising the planet.
          </div>
          <div className="mission-text-detailed">
            <p>
              Founded in Gurugram, SuryaTech was born out of a critical necessity: India's rapid economic expansion was colliding with an aging, fossil-fuel-dependent grid. We recognized that true energy independence for homeowners and enterprises alike required more than just installing imported panels—it required end-to-end architectural integration.
            </p>
            <p>
              Today, we deploy utility-grade hardware tailored specifically for extreme Indian climates. From navigating complex state-level DISCOM net-metering policies to integrating advanced lithium-ion storage, we handle the entire lifecycle. Our goal is absolute zero electricity bills for our clients, creating a decentralized grid that is resilient, clean, and infinite.
            </p>
          </div>
        </motion.div>
      </section>

      {/* 3. Our Footprint (Impact Stats) */}
      <section className="impact-stats-section">
        <div className="container">
          <motion.div 
            className="stats-grid-premium"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="stat-column">
              <span className="stat-giant">125</span>
              <span className="stat-label">Megawatts Installed</span>
            </div>
            <div className="stat-column">
              <span className="stat-giant text-saffron">4.2M</span>
              <span className="stat-label">Tons of CO2 Offset</span>
            </div>
            <div className="stat-column">
              <span className="stat-giant">14</span>
              <span className="stat-label">Indian States Covered</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. The Leadership Team */}
      <section className="leadership-section container">
        <div className="leadership-header">
          <span className="section-tag-india text-saffron">Leadership</span>
          <h2>The Minds Behind the Grid</h2>
        </div>

        <div className="leadership-grid">
          
          <motion.div 
            className="leader-card glass-panel-india"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="leader-img-wrapper">
              <img src={founderImg} alt="Vikram Sharma - Founder & CEO" className="leader-img" />
            </div>
            <div className="leader-info">
              <h3>Vikram Sharma</h3>
              <span className="leader-role text-saffron">Founder & Chief Executive Officer</span>
              <p>With over 15 years in global energy markets, Vikram returned to India to pioneer localized, decentralized solar infrastructure. He leads our strategic expansion and government liaison initiatives.</p>
            </div>
          </motion.div>

          <motion.div 
            className="leader-card glass-panel-india"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="leader-img-wrapper">
              <img src={cofounderImg} alt="Dr. Ananya Desai - Co-Founder & Chief Architect" className="leader-img" />
            </div>
            <div className="leader-info">
              <h3>Dr. Ananya Desai</h3>
              <span className="leader-role text-saffron">Co-Founder & Chief Architect</span>
              <p>A former lead engineer at top European renewable firms, Dr. Desai architects our proprietary structural mounting systems and oversees the integration of high-density battery storage ecosystems.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 5. Join the Mission CTA */}
      <section className="join-mission-section">
        <motion.div 
          className="container text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="join-content glass-panel-india">
            <h2>Build the Future With Us</h2>
            <p>We are constantly seeking brilliant engineers, installation specialists, and visionaries to join our ranks.</p>
            <Link to="/quote" className="btn-pill primary-pill-india cta-btn">
              View Open Roles <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default About;
