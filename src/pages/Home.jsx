import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

// Importing images
import heroVilla from '../assets/indian_solar_villa.png';
import founderImg from '../assets/indian_founder_ceo.png';
import batteryImg from '../assets/premium_home_battery.png';
import luxuryHomeImg from '../assets/luxury_home_exterior.png';

const Home = () => {
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Our engineering team will contact you shortly.');
    setFormData({ name: '', phone: '', city: '', message: '' });
  };

  // FAQ State
  const [activeFaq, setActiveFaq] = useState(null);
  
  const faqs = [
    {
      question: "How long does a typical installation take?",
      answer: "Once permits and DISCOM approvals are secured, our certified engineering team can typically complete a residential rooftop installation in 1 to 2 days, minimizing any disruption to your home."
    },
    {
      question: "What happens during a grid power cut?",
      answer: "Standard grid-tied systems shut down during a blackout for safety reasons. However, if you opt for our Hybrid Ecosystem with a Home Battery, your system will automatically isolate from the grid and continue powering your home seamlessly."
    },
    {
      question: "How exactly does the PM Surya Ghar subsidy work?",
      answer: "The central government provides a direct subsidy up to ₹78,000 for residential installations up to 3kW. We handle all the paperwork, registration on the national portal, and coordinate with your local DISCOM to ensure you receive the funds directly in your bank account."
    },
    {
      question: "Are the panels durable enough for Indian weather?",
      answer: "Absolutely. We utilize premium N-Type TOPCon panels mounted on anodized aluminum structures designed to withstand 50°C+ summer heat, heavy monsoon downpours, and high wind loads."
    }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="home-india-premium">
      
      {/* 1. Premium Hero Section */}
      <section className="hero-india">
        <div className="hero-bg-wrapper">
          <img src={heroVilla} alt="Luxury Indian Villa with Solar Panels" className="hero-bg-img" />
          <div className="hero-overlay-gradient"></div>
        </div>

        <div className="hero-content container">
          <motion.div 
            className="hero-text-block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="badge-glass-india">
              <span className="dot pulse-dot-saffron"></span>
              Make in India. Powering Bharat.
            </div>
            <h1 className="hero-title-massive">
              Zero Electricity Bills.<br />
              <span className="text-gradient-saffron">Infinite Power.</span>
            </h1>
            <p className="hero-subtitle">
              Transform your rooftop into a premium power plant. Leverage the PM Surya Ghar Yojana and secure your energy independence against rising DISCOM tariffs.
            </p>
            <div className="hero-actions">
              <Link to="/quote" className="btn-pill primary-pill-india">
                Get Free Site Survey <i className="fa-solid fa-arrow-right"></i>
              </Link>
              <a href="#contact" className="btn-pill secondary-pill-glass">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PM Surya Ghar Subsidy Banner */}
      <section className="subsidy-banner">
        <div className="container banner-flex">
          <div className="banner-icon"><i className="fa-solid fa-landmark-dome"></i></div>
          <div className="banner-text">
            <h3>PM Surya Ghar: Muft Bijli Yojana Active</h3>
            <p>Claim up to <strong>₹78,000</strong> in direct central subsidies for residential rooftop solar installations. We handle all DISCOM approvals.</p>
          </div>
          <Link to="/quote" className="btn-outline-light">Check Eligibility</Link>
        </div>
      </section>

      {/* 3. Core Benefits Grid */}
      <section className="core-benefits-section">
        <div className="container">
          <motion.div 
            className="benefits-grid"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="benefit-col">
              <div className="benefit-icon text-saffron"><i className="fa-solid fa-bolt"></i></div>
              <h3>Energy Independence</h3>
              <p>Shield yourself from unpredictable grid outages and ever-increasing electricity tariffs. Generate, store, and consume your own clean power.</p>
            </div>
            <div className="benefit-col">
              <div className="benefit-icon text-saffron"><i className="fa-solid fa-mobile-screen"></i></div>
              <h3>24/7 Telemetry</h3>
              <p>Monitor your exact generation, household consumption, and financial savings in real-time through our proprietary mobile application.</p>
            </div>
            <div className="benefit-col">
              <div className="benefit-icon text-saffron"><i className="fa-solid fa-shield-halved"></i></div>
              <h3>Engineered for Extremes</h3>
              <p>Utilizing high-efficiency N-Type cells and robust mounting structures guaranteed to perform flawlessly through brutal summers and heavy monsoons.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. The Ecosystem Section (Visual Integration) */}
      <section className="ecosystem-section">
        <div className="ecosystem-bg">
          <img src={batteryImg} alt="Premium Home Battery System" className="ecosystem-bg-img" />
          <div className="ecosystem-overlay"></div>
        </div>
        
        <div className="container ecosystem-content">
          <motion.div 
            className="ecosystem-text-card glass-panel-india"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-tag-india">The Architecture</span>
            <h2>Power Everything.</h2>
            <p>
              Our systems are not just solar panels; they are fully integrated energy ecosystems. 
              Sunlight is captured by hyper-efficient monocrystalline cells, converted seamlessly by smart microinverters, 
              and stored in our high-density lithium-ion home battery for use long after the sun goes down.
            </p>
            <ul className="ecosystem-list">
              <li><i className="fa-solid fa-check text-saffron"></i> <strong>Generate:</strong> Roof-integrated N-Type Panels</li>
              <li><i className="fa-solid fa-check text-saffron"></i> <strong>Convert:</strong> Intelligent Hybrid Inverters</li>
              <li><i className="fa-solid fa-check text-saffron"></i> <strong>Store:</strong> Seamless Backup Battery Integration</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 5. Editorial Vision / Founder */}
      <section className="editorial-about-section">
        <div className="container">
          <div className="editorial-split">
            {/* Text Side */}
            <motion.div 
              className="editorial-content"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-tag-india">The Vision</span>
              <h2 className="editorial-title">
                Architecting India's <br/>
                <span className="text-gradient-saffron">Energy Future</span>
              </h2>
              <div className="editorial-divider"></div>
              <p className="editorial-paragraph">
                "We founded SuryaTech with a singular mission: to democratize access to hyper-efficient, premium solar infrastructure across India. We don't just install panels; we architect complete energy ecosystems designed specifically to withstand the brutal realities of Indian summers and grid fluctuations."
              </p>
              <div className="founder-signature-block">
                <h4>Vikram Sharma</h4>
                <p>Founder & Chief Engineer</p>
              </div>
              <div className="stats-row">
                <div className="stat-mini">
                  <span className="stat-mini-num">12+</span>
                  <span className="stat-mini-lbl">Years Experience</span>
                </div>
                <div className="stat-mini">
                  <span className="stat-mini-num">500+</span>
                  <span className="stat-mini-lbl">Installations</span>
                </div>
                <div className="stat-mini">
                  <span className="stat-mini-num">25yr</span>
                  <span className="stat-mini-lbl">Performance Guarantee</span>
                </div>
              </div>
            </motion.div>

            {/* Image Side */}
            <motion.div 
              className="editorial-image-wrapper"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
            >
              <div className="editorial-image-frame glass-panel-india">
                <img src={founderImg} alt="Founder in Office" className="editorial-img" />
                <div className="image-accent-border"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials / Case Studies */}
      <section className="testimonials-section">
        <div className="testimonials-bg">
          <img src={luxuryHomeImg} alt="Luxury Home Exterior" className="testimonials-bg-img" />
          <div className="testimonials-overlay"></div>
        </div>
        
        <div className="container testimonials-content">
          <motion.div 
            className="testimonials-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Stories of Independence</h2>
            <p>Join hundreds of homeowners and businesses powering their lives purely from the sun.</p>
          </motion.div>

          <div className="testimonials-grid">
            <motion.div className="testimonial-card glass-panel-india" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="quote-mark text-saffron">"</div>
              <p className="testimonial-text">"Our summer electricity bills used to cross ₹25,000 due to air conditioning. After SuryaTech installed a 10kW system, our bill is consistently zero, and we are actually earning from the DISCOM."</p>
              <div className="testimonial-author">
                <h4>Rajesh Khanna</h4>
                <span>Residential Client, Delhi</span>
              </div>
            </motion.div>
            
            <motion.div className="testimonial-card glass-panel-india" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <div className="quote-mark text-saffron">"</div>
              <p className="testimonial-text">"The engineering team was exceptional. They handled the structural integrity tests for our warehouse and navigated the complex net-metering paperwork without a single hiccup."</p>
              <div className="testimonial-author">
                <h4>Priya Patel</h4>
                <span>Commercial Client, Gujarat</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Accordion */}
      <section className="faq-section">
        <div className="container">
          <div className="faq-layout">
            <motion.div 
              className="faq-header-side"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2>Frequently Asked Questions</h2>
              <p>Everything you need to know about transitioning to solar energy.</p>
            </motion.div>
            
            <div className="faq-list-side">
              {faqs.map((faq, index) => (
                <motion.div 
                  key={index} 
                  className={`faq-item ${activeFaq === index ? 'active' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <button className="faq-question" onClick={() => toggleFaq(index)}>
                    <h3>{faq.question}</h3>
                    <div className="faq-icon">
                      <i className={`fa-solid ${activeFaq === index ? 'fa-minus' : 'fa-plus'}`}></i>
                    </div>
                  </button>
                  <AnimatePresence>
                    {activeFaq === index && (
                      <motion.div 
                        className="faq-answer-wrapper"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="faq-answer">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Premium Contact Form */}
      <section id="contact" className="contact-section">
        <div className="container">
          <motion.div 
            className="contact-glass-container glass-panel-india"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="contact-grid">
              {/* Contact Info */}
              <div className="contact-info-side">
                <h2>Ready to power your independence?</h2>
                <p>Drop us a line. Our engineering team will review your requirements and schedule a complimentary site survey.</p>
                <div className="contact-methods">
                  <div className="contact-method-item">
                    <i className="fa-solid fa-phone text-saffron"></i>
                    <div>
                      <h4>Call Us Directly</h4>
                      <p>+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="contact-method-item">
                    <i className="fa-solid fa-envelope text-saffron"></i>
                    <div>
                      <h4>Email Engineering</h4>
                      <p>projects@suryatech.in</p>
                    </div>
                  </div>
                  <div className="contact-method-item">
                    <i className="fa-solid fa-location-dot text-saffron"></i>
                    <div>
                      <h4>Headquarters</h4>
                      <p>Cyber City, Gurugram, Haryana</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Side */}
              <div className="contact-form-side">
                <form onSubmit={handleSubmit} className="premium-form">
                  <div className="form-group">
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required placeholder=" " />
                    <label htmlFor="name">Full Name</label>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} required placeholder=" " />
                      <label htmlFor="phone">Phone Number</label>
                    </div>
                    <div className="form-group">
                      <input type="text" id="city" name="city" value={formData.city} onChange={handleInputChange} required placeholder=" " />
                      <label htmlFor="city">City</label>
                    </div>
                  </div>
                  <div className="form-group">
                    <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows="4" placeholder=" "></textarea>
                    <label htmlFor="message">Project Requirements (Optional)</label>
                  </div>
                  <button type="submit" className="btn-pill primary-pill-india submit-btn">
                    Submit Request <i className="fa-solid fa-paper-plane"></i>
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Home;
