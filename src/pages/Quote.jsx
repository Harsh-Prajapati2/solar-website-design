import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Quote.css';

const Quote = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    propertyType: 'residential',
    avgBill: 5000,
    roofType: 'rcc_flat',
    shading: 'none',
    wantSubsidy: true,
    fullName: '',
    email: '',
    phone: '',
    pincode: '',
    city: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (field, val) => {
    setFormData(prev => ({
      ...prev,
      [field]: val
    }));
    // Clear error
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateStep3 = () => {
    const tempErrors = {};
    if (!formData.fullName.trim()) tempErrors.fullName = 'Full name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = 'Valid email is required';
    if (!formData.phone.trim() || formData.phone.length < 10) tempErrors.phone = 'Valid 10-digit mobile number required';
    if (!formData.pincode.trim() || formData.pincode.length !== 6) tempErrors.pincode = 'Valid 6-digit PIN code required';
    if (!formData.city.trim()) tempErrors.city = 'City is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 || step === 2) {
      setStep(prev => prev + 1);
    } else if (step === 3) {
      if (validateStep3()) {
        setStep(4); // Show success screen
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  // Format numbers to Indian standard (₹ 1,00,000)
  const formatINR = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Animation variants
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: 'easeOut' }
    },
    exit: (direction) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      transition: { duration: 0.3, ease: 'easeIn' }
    })
  };

  // Track direction for animation
  const [direction, setDirection] = useState(1);

  const triggerNext = () => {
    setDirection(1);
    handleNext();
  };

  const triggerBack = () => {
    setDirection(-1);
    handleBack();
  };

  return (
    <div className="quote-page-premium">
      {/* Hero Section */}
      <section className="quote-hero-cinematic">
        <div className="container text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-tag-india text-saffron">Custom Engineering</span>
            <h1 className="quote-title-massive">Request Your <span className="text-gradient-saffron">Blueprint</span></h1>
            <p className="quote-subtitle">
              Submit your property parameters below. Our grid analysts will generate a high-resolution 3D layout and precise ROI projection tailored to your roof.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Wizard Section */}
      <section className="quote-wizard-section">
        <div className="container">
          <motion.div 
            className="wizard-card-premium glass-panel-india"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Premium Stepper */}
            {step < 4 && (
              <div className="premium-stepper-wrapper">
                <div className={`premium-step ${step >= 1 ? 'active' : ''}`}>
                  <div className="step-number">01</div>
                  <div className="step-name">Profile</div>
                </div>
                <div className={`premium-step-divider ${step >= 2 ? 'active' : ''}`}></div>
                
                <div className={`premium-step ${step >= 2 ? 'active' : ''}`}>
                  <div className="step-number">02</div>
                  <div className="step-name">Site Specs</div>
                </div>
                <div className={`premium-step-divider ${step >= 3 ? 'active' : ''}`}></div>
                
                <div className={`premium-step ${step >= 3 ? 'active' : ''}`}>
                  <div className="step-number">03</div>
                  <div className="step-name">Dispatch</div>
                </div>
              </div>
            )}

            {/* Form Content */}
            <div className="wizard-form-viewport">
              <AnimatePresence mode="wait" custom={direction}>
                
                {/* Step 1: Property Details */}
                {step === 1 && (
                  <motion.div 
                    key="step1"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="form-step-container"
                  >
                    <h2 className="step-title">Asset Parameters</h2>
                    
                    <div className="quote-form-group">
                      <label className="form-label">Property Classification</label>
                      <div className="radio-tile-grid">
                        <div
                          className={`radio-tile-premium ${formData.propertyType === 'residential' ? 'active' : ''}`}
                          onClick={() => handleInputChange('propertyType', 'residential')}
                        >
                          <i className="fa-solid fa-house"></i>
                          <span>Residential</span>
                        </div>
                        <div
                          className={`radio-tile-premium ${formData.propertyType === 'commercial' ? 'active' : ''}`}
                          onClick={() => handleInputChange('propertyType', 'commercial')}
                        >
                          <i className="fa-solid fa-industry"></i>
                          <span>Commercial / Industrial</span>
                        </div>
                      </div>
                    </div>

                    <div className="quote-form-group">
                      <div className="slider-header-flex">
                        <label className="form-label">Average Monthly Electricity Bill</label>
                        <span className="slider-value-highlight text-saffron">{formatINR(formData.avgBill)}</span>
                      </div>
                      <input
                        type="range"
                        min={formData.propertyType === 'residential' ? "1000" : "10000"}
                        max={formData.propertyType === 'residential' ? "25000" : "500000"}
                        step={formData.propertyType === 'residential' ? "500" : "5000"}
                        value={formData.avgBill}
                        onChange={(e) => handleInputChange('avgBill', Number(e.target.value))}
                        className="range-input-saffron"
                      />
                      <div className="slider-bounds-flex">
                        <span>{formatINR(formData.propertyType === 'residential' ? 1000 : 10000)}</span>
                        <span>{formatINR(formData.propertyType === 'residential' ? 25000 : 500000)}+</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Roof Details */}
                {step === 2 && (
                  <motion.div 
                    key="step2"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="form-step-container"
                  >
                    <h2 className="step-title">Rooftop Architecture</h2>
                    
                    <div className="quote-form-group">
                      <label className="form-label">Primary Covering Material</label>
                      <div className="arch-tiles-grid">
                        {[
                          { id: 'rcc_flat', icon: 'fa-building', label: 'RCC Flat Roof', sub: 'Standard Concrete' },
                          { id: 'metal_sheet', icon: 'fa-warehouse', label: 'Metal Shed', sub: 'Tin / Industrial' },
                          { id: 'clay_tiles', icon: 'fa-house-chimney', label: 'Clay Tiles', sub: 'Mangalore Style' },
                          { id: 'asbestos', icon: 'fa-industry', label: 'Asbestos', sub: 'Corrugated Sheet' }
                        ].map(item => (
                          <div
                            key={item.id}
                            className={`arch-tile ${formData.roofType === item.id ? 'active' : ''}`}
                            onClick={() => handleInputChange('roofType', item.id)}
                          >
                            <i className={`fa-solid ${item.icon}`}></i>
                            <div className="arch-tile-text">
                              <strong>{item.label}</strong>
                              <span>{item.sub}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="quote-form-group">
                      <label className="form-label">Shadow Obstructions</label>
                      <div className="arch-tiles-grid shadow-grid">
                        {[
                          { id: 'none', icon: 'fa-sun', label: 'Clear Sky', sub: 'No Shadows' },
                          { id: 'light', icon: 'fa-cloud-sun', label: 'Light', sub: 'Some Trees/Poles' },
                          { id: 'heavy', icon: 'fa-tree', label: 'Heavy', sub: 'Dense Coverage' }
                        ].map(item => (
                          <div
                            key={item.id}
                            className={`arch-tile ${formData.shading === item.id ? 'active' : ''}`}
                            onClick={() => handleInputChange('shading', item.id)}
                          >
                            <i className={`fa-solid ${item.icon}`}></i>
                            <div className="arch-tile-text">
                              <strong>{item.label}</strong>
                              <span>{item.sub}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {formData.propertyType === 'residential' && (
                      <div className="quote-form-group subsidy-toggle-group">
                        <label className="form-label">PM Surya Ghar Subsidy</label>
                        <div 
                          className={`subsidy-toggle-box ${formData.wantSubsidy ? 'active' : ''}`}
                          onClick={() => handleInputChange('wantSubsidy', !formData.wantSubsidy)}
                        >
                          <div className="toggle-icon">
                            <i className={`fa-solid ${formData.wantSubsidy ? 'fa-check text-saffron' : 'fa-xmark'}`}></i>
                          </div>
                          <div className="toggle-info">
                            <strong>Opt-in for processing</strong>
                            <span>I want Solaris to process the central government subsidy paperwork on my behalf.</span>
                          </div>
                        </div>
                      </div>
                    )}

                  </motion.div>
                )}

                {/* Step 3: Contact Info */}
                {step === 3 && (
                  <motion.div 
                    key="step3"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="form-step-container"
                  >
                    <h2 className="step-title">Dispatch Coordinates</h2>
                    <p className="step-desc">Where should we send your custom engineering layout?</p>

                    <div className="form-inputs-grid-premium">
                      <div className="input-wrap">
                        <label>Full Name</label>
                        <input
                          type="text"
                          placeholder="Arjun Sharma"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          className={errors.fullName ? 'error' : ''}
                        />
                        {errors.fullName && <span className="error-txt">{errors.fullName}</span>}
                      </div>

                      <div className="input-wrap">
                        <label>Email Address</label>
                        <input
                          type="email"
                          placeholder="arjun@example.in"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className={errors.email ? 'error' : ''}
                        />
                        {errors.email && <span className="error-txt">{errors.email}</span>}
                      </div>

                      <div className="input-wrap">
                        <label>Mobile Number (+91)</label>
                        <input
                          type="tel"
                          placeholder="98765 43210"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className={errors.phone ? 'error' : ''}
                        />
                        {errors.phone && <span className="error-txt">{errors.phone}</span>}
                      </div>

                      <div className="input-wrap">
                        <label>PIN Code (Serviceability Check)</label>
                        <input
                          type="text"
                          maxLength="6"
                          placeholder="560001"
                          value={formData.pincode}
                          onChange={(e) => handleInputChange('pincode', e.target.value.replace(/\D/g, ''))}
                          className={errors.pincode ? 'error' : ''}
                        />
                        {errors.pincode && <span className="error-txt">{errors.pincode}</span>}
                      </div>
                      
                      <div className="input-wrap full-width-input">
                        <label>City / Region</label>
                        <input
                          type="text"
                          placeholder="Bengaluru, Karnataka"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          className={errors.city ? 'error' : ''}
                        />
                        {errors.city && <span className="error-txt">{errors.city}</span>}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Success Screen */}
                {step === 4 && (
                  <motion.div 
                    key="step4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="success-step-premium text-center"
                  >
                    <div className="success-icon-glow">
                      <i className="fa-solid fa-check text-saffron"></i>
                    </div>
                    <h2>Data Received Successfully</h2>
                    <p className="success-msg-main">
                      Thank you, <strong>{formData.fullName}</strong>. Our engineering core is processing your parameters for <strong>{formData.city}</strong> (PIN: {formData.pincode}).
                    </p>
                    
                    <div className="success-action-box glass-panel-india">
                      <h4>Next Protocol</h4>
                      <ul>
                        <li><i className="fa-solid fa-file-pdf text-saffron"></i> A detailed 3D blueprint and ROI matrix will be delivered to <strong>{formData.email}</strong> within 24 hours.</li>
                        <li><i className="fa-solid fa-headset text-saffron"></i> A Solaris grid analyst will reach out on <strong>+91 {formData.phone}</strong> to schedule your free physical site survey.</li>
                      </ul>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Controls Footer */}
            {step < 4 && (
              <div className="wizard-controls-footer">
                <button
                  type="button"
                  className={`btn-control btn-back ${step === 1 ? 'hidden' : ''}`}
                  onClick={triggerBack}
                >
                  <i className="fa-solid fa-arrow-left"></i> Previous
                </button>

                <button
                  type="button"
                  className="btn-control btn-next primary-pill-india"
                  onClick={triggerNext}
                >
                  {step === 3 ? 'Initiate Engineering Run' : 'Next Step'} <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            )}

          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Quote;
