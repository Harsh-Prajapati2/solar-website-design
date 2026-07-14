import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Services.css';

// Importing generated images
import heroRooftopImg from '../assets/premium_rooftop_hero.png';
import commercialImg from '../assets/commercial_solar_warehouse.png';
import inverterImg from '../assets/premium_smart_inverter.png';
import batteryImg from '../assets/premium_home_battery.png';
import monitoringImg from '../assets/solar_app_mockup.png';

const Services = () => {
  return (
    <div className="services-page-premium">
      
      {/* 1. Cinematic Services Hero */}
      <section className="services-hero-cinematic">
        <div className="services-hero-bg">
          <img src={heroRooftopImg} alt="Luxury Indian Home with Solar" className="services-hero-img" />
          <div className="services-hero-overlay"></div>
        </div>
        
        <div className="services-hero-content container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="section-tag-india text-saffron">Our Expertise</span>
            <h1 className="services-title-massive">
              Powering Every Scale.<br />
              From <span className="text-gradient-saffron">Homes to Industries</span>.
            </h1>
            <p className="services-hero-subtitle">
              We design, engineer, and deploy high-performance energy infrastructure tailored for the Indian grid.
            </p>
          </motion.div>
        </div>
      </section>
 
      {/* 2. Our Premium Offerings (Product Lines) */}
      <section className="product-lines-section">
        
        {/* Residential Line */}
        <div className="product-line-block" id="residential">
          <div className="product-line-text container">
            <motion.div 
              className="pl-text-wrapper"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="pl-category">Residential Infrastructure</span>
              <h2>Zero-Bill Independence.</h2>
              <p>
                Transform your home into a decentralized power plant. Our residential systems are engineered to eliminate your DISCOM bills entirely while shielding your family from grid fluctuations.
              </p>
              <div className="pl-subsidy-alert">
                <i className="fa-solid fa-landmark-dome text-saffron"></i>
                <div>
                  <strong>PM Surya Ghar Integrated</strong>
                  <span>We process all paperwork for your ₹78,000 central subsidy.</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="product-line-image right-image">
            <img src={heroRooftopImg} alt="Residential Solar" />
          </div>
        </div>
 
        {/* Commercial Line */}
        <div className="product-line-block reverse-layout" id="commercial">
          <div className="product-line-image left-image">
            <img src={commercialImg} alt="Commercial Solar Installation" />
          </div>
          <div className="product-line-text container reverse-text">
            <motion.div 
              className="pl-text-wrapper"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="pl-category text-saffron">C&I Infrastructure</span>
              <h2>Massive Scale. Maximum ROI.</h2>
              <p>
                For factories, warehouses, and corporate campuses, energy is a major operating expense. Our utility-grade commercial arrays utilize unused roof space to deliver sub-4-year payback periods, backed by accelerated depreciation tax benefits.
              </p>
              <ul className="pl-features-list">
                <li><i className="fa-solid fa-check text-saffron"></i> Custom structural engineering for metal roofs</li>
                <li><i className="fa-solid fa-check text-saffron"></i> 3-Phase high-capacity net-metering</li>
                <li><i className="fa-solid fa-check text-saffron"></i> Zero-downtime integration</li>
              </ul>
            </motion.div>
          </div>
        </div>

      </section>
 
      {/* 3. The Hardware Ecosystem */}
      <section className="hardware-ecosystem-section">
        <div className="container">
          <div className="hardware-header">
            <span className="section-tag-india text-saffron">Technology</span>
            <h2>The Hardware Ecosystem</h2>
            <p>We deploy only Tier-1, hyper-efficient hardware designed to withstand 50°C+ summers and severe monsoons.</p>
          </div>
 
          <div className="hardware-grid">
            
            <motion.div 
              className="hardware-card glass-panel-india"
              id="inverters"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="hw-image-container">
                <img src={inverterImg} alt="Smart Hybrid Inverter" className="hw-img" />
              </div>
              <div className="hw-info">
                <h3>Smart Hybrid Inverters</h3>
                <p>The brain of your energy system. Intelligently routes DC power from panels to your home, battery, or back to the grid for net-metering credits.</p>
                <div className="hw-spec"><span className="hw-spec-val text-saffron">98.5%</span> <span className="hw-spec-lbl">Conversion Efficiency</span></div>
              </div>
            </motion.div>
 
            <motion.div 
              className="hardware-card glass-panel-india"
              id="storage"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="hw-image-container">
                <img src={batteryImg} alt="Home Battery Storage" className="hw-img" />
              </div>
              <div className="hw-info">
                <h3>Lithium Storage Vault</h3>
                <p>Seamless backup power during grid failures. Store excess solar energy generated during the day to power your home through the night.</p>
                <div className="hw-spec"><span className="hw-spec-val text-saffron">10+ yr</span> <span className="hw-spec-lbl">Performance Warranty</span></div>
              </div>
            </motion.div>

            <motion.div 
              className="hardware-card glass-panel-india"
              id="monitoring"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="hw-image-container">
                <img src={monitoringImg} alt="Solaris Pulse Monitoring" className="hw-img" />
              </div>
              <div className="hw-info">
                <h3>Energy Monitoring</h3>
                <p>Track your energy production, grid export, battery levels, and household consumption in real-time with our companion mobile and web app.</p>
                <div className="hw-spec"><span className="hw-spec-val text-saffron">Real-time</span> <span className="hw-spec-lbl">Cloud Telemetry</span></div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. Deployment Process */}
      <section className="process-section">
        <div className="container">
          <div className="process-header text-center">
            <h2>The Deployment Protocol</h2>
          </div>
          
          <div className="process-timeline">
            <motion.div className="process-step" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="step-number text-saffron">01</div>
              <div className="step-content glass-panel-india">
                <h3>Site Survey & Feasibility</h3>
                <p>Our engineers visit your property to assess roof structural integrity, shadow analysis, and historical energy consumption patterns.</p>
              </div>
            </motion.div>
            
            <motion.div className="process-step" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="step-number text-saffron">02</div>
              <div className="step-content glass-panel-india">
                <h3>Custom Architecture</h3>
                <p>We draft a bespoke 3D system design, ensuring maximum generation density while maintaining the aesthetic flow of your property.</p>
              </div>
            </motion.div>

            <motion.div className="process-step" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="step-number text-saffron">03</div>
              <div className="step-content glass-panel-india">
                <h3>DISCOM & Subsidy Clearances</h3>
                <p>We handle 100% of the bureaucratic heavy lifting, securing net-metering approvals and processing your PM Surya Ghar subsidy application.</p>
              </div>
            </motion.div>

            <motion.div className="process-step" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <div className="step-number text-saffron">04</div>
              <div className="step-content glass-panel-india">
                <h3>Installation & Commissioning</h3>
                <p>Our certified technicians deploy the hardware in 1-3 days. Your system is then activated, instantly zeroing out your utility bills.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="services-cta-section">
        <motion.div 
          className="container text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="services-cta-content glass-panel-india">
            <h2>Ready to Secure Your Energy Future?</h2>
            <p>Our engineering team is ready to design your custom ecosystem.</p>
            <Link to="/quote" className="btn-pill primary-pill-india cta-btn">
              Get Your Custom Quote <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Services;
