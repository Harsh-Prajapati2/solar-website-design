import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Calculator.css';

const Calculator = () => {
  // Input States
  const [isResidential, setIsResidential] = useState(true);
  const [monthlyBill, setMonthlyBill] = useState(5000);
  
  // Computed Metrics States
  const [systemSize, setSystemSize] = useState(0);
  const [grossCost, setGrossCost] = useState(0);
  const [subsidy, setSubsidy] = useState(0);
  const [netCost, setNetCost] = useState(0);
  const [monthlySavings, setMonthlySavings] = useState(0);
  const [paybackYears, setPaybackYears] = useState(0);
  const [savings25, setSavings25] = useState(0);
  const [trees, setTrees] = useState(0);
  const [co2, setCo2] = useState(0);

  useEffect(() => {
    // 1. Calculate Required System Size
    // Assumption: Grid tariff = ₹8/unit, 1kW generates 120 units/month
    const unitsConsumed = monthlyBill / 8;
    let size = unitsConsumed / 120;
    
    // Minimum system size realistically is 1kW
    size = Math.max(size, 1);
    
    // Round to 1 decimal for realism (e.g., 3.2 kW)
    size = Math.round(size * 10) / 10;

    // 2. Calculate Gross Cost
    // Assumption: Premium installation = ₹60,000 / kW
    const cost = size * 60000;

    // 3. Calculate PM Surya Ghar Subsidy (Only for Residential)
    let sub = 0;
    if (isResidential) {
      if (size <= 2) {
        sub = size * 30000;
      } else if (size > 2 && size < 3) {
        sub = 60000 + ((size - 2) * 18000);
      } else if (size >= 3) {
        sub = 78000;
      }
    }

    // 4. Calculate Net Cost
    const net = cost - sub;

    // 5. Calculate Savings
    // Monthly savings maxes out at current bill
    const generatedValue = (size * 120) * 8; 
    const savedMonthly = Math.min(generatedValue, monthlyBill);
    const savedYearly = savedMonthly * 12;

    // 6. Payback and 25-Year ROI
    const payback = savedYearly > 0 ? (net / savedYearly).toFixed(1) : 0;
    const netProfit25 = Math.round((savedYearly * 25) - net);

    // 7. Environmental Impact
    const yearlyCo2 = (size * 1.15).toFixed(1);
    const treesEquivalent = Math.round(size * 50);

    // Update States
    setSystemSize(size);
    setGrossCost(cost);
    setSubsidy(Math.round(sub));
    setNetCost(Math.round(net));
    setMonthlySavings(Math.round(savedMonthly));
    setPaybackYears(payback);
    setSavings25(netProfit25);
    setCo2(yearlyCo2);
    setTrees(treesEquivalent);

  }, [monthlyBill, isResidential]);

  // Format numbers to Indian standard (₹ 1,00,000)
  const formatINR = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="calculator-page-premium">
      
      {/* Hero Header */}
      <section className="calculator-hero-india">
        <div className="container text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-tag-india text-saffron">Financial Intelligence</span>
            <h1 className="calc-title-massive">Calculate Your <br /><span className="text-gradient-saffron">Independence</span>.</h1>
            <p className="calc-subtitle">
              Discover your exact system requirements, direct government subsidies, and 25-year financial yield based on current Indian grid tariffs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Interactive Widget */}
      <section className="calculator-widget-section">
        <div className="container">
          <motion.div 
            className="calc-widget-grid"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            
            {/* Left Panel: Inputs */}
            <div className="calc-inputs-panel glass-panel-india">
              <h2 className="panel-title">Asset Requirements</h2>

              {/* Toggle Res/Com */}
              <div className="type-toggle-wrapper">
                <button 
                  className={`type-toggle-btn ${isResidential ? 'active' : ''}`}
                  onClick={() => setIsResidential(true)}
                >
                  <i className="fa-solid fa-house"></i> Residential
                </button>
                <button 
                  className={`type-toggle-btn ${!isResidential ? 'active' : ''}`}
                  onClick={() => setIsResidential(false)}
                >
                  <i className="fa-solid fa-industry"></i> Commercial
                </button>
              </div>

              {/* Main Slider */}
              <div className="slider-group-india">
                <div className="slider-header">
                  <label>Average Monthly Electricity Bill</label>
                  <span className="slider-value-display text-saffron">{formatINR(monthlyBill)}</span>
                </div>
                
                <input 
                  type="range" 
                  min={isResidential ? "1000" : "10000"} 
                  max={isResidential ? "25000" : "500000"} 
                  step={isResidential ? "500" : "5000"} 
                  value={monthlyBill} 
                  onChange={(e) => setMonthlyBill(Number(e.target.value))} 
                  className="range-input-saffron"
                />
                
                <div className="slider-bounds">
                  <span>{formatINR(isResidential ? 1000 : 10000)}</span>
                  <span>{formatINR(isResidential ? 25000 : 500000)}+</span>
                </div>
              </div>

              {/* Technical Assumptions Box */}
              <div className="tech-assumptions-box">
                <h4>Calculation Parameters</h4>
                <ul>
                  <li><i className="fa-solid fa-bolt"></i> Average Grid Tariff: ₹8 / kWh</li>
                  <li><i className="fa-solid fa-sun"></i> System Output: ~120 units / kW / month</li>
                  <li><i className="fa-solid fa-microchip"></i> Premium Hardware Cost: ₹60,000 / kW</li>
                </ul>
              </div>

              {/* Subsidy Alert */}
              <AnimatePresence>
                {isResidential && subsidy > 0 && (
                  <motion.div 
                    className="subsidy-alert-box"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="subsidy-icon"><i className="fa-solid fa-landmark-dome"></i></div>
                    <div className="subsidy-text">
                      <strong>PM Surya Ghar Subsidy Applied</strong>
                      <p>You are eligible for {formatINR(subsidy)} in direct central financial assistance.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Right Panel: Outputs */}
            <div className="calc-outputs-panel glass-panel-india">
              <h2 className="panel-title">Projected Yield</h2>

              {/* Primary Output Grid */}
              <div className="outputs-data-grid">
                
                <div className="data-card">
                  <span className="data-lbl">Required System</span>
                  <div className="data-val">
                    {systemSize} <span className="data-unit">kW</span>
                  </div>
                  <span className="data-sublbl">Needs ~{Math.round(systemSize * 100)} sq.ft roof</span>
                </div>

                <div className="data-card">
                  <span className="data-lbl">Gross Cost</span>
                  <div className="data-val">
                    {formatINR(grossCost)}
                  </div>
                  <span className="data-sublbl">Before subsidies</span>
                </div>

                <div className="data-card highlight-card">
                  <span className="data-lbl text-saffron">Net Capital Required</span>
                  <div className="data-val text-saffron">
                    {formatINR(netCost)}
                  </div>
                  <span className="data-sublbl">After {formatINR(subsidy)} subsidy</span>
                </div>

                <div className="data-card">
                  <span className="data-lbl">Payback Period</span>
                  <div className="data-val">
                    {paybackYears} <span className="data-unit">Yrs</span>
                  </div>
                  <span className="data-sublbl">Return on investment</span>
                </div>

              </div>

              {/* Lifetime Savings */}
              <div className="lifetime-savings-container">
                <div className="savings-header">
                  <span className="savings-title">25-Year Cumulative Savings</span>
                  <span className="savings-number text-saffron">{formatINR(savings25)}</span>
                </div>
                <div className="savings-bar-bg">
                  <motion.div 
                    className="savings-bar-fill" 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                  ></motion.div>
                </div>
                <p className="savings-note">Based on 25-year panel performance warranty and constant grid tariffs.</p>
              </div>

              {/* Eco Impact */}
              <div className="eco-impact-row">
                <div className="eco-item">
                  <i className="fa-solid fa-cloud-arrow-down"></i>
                  <div>
                    <strong>{co2} Tons</strong>
                    <span>CO₂ Prevented Yearly</span>
                  </div>
                </div>
                <div className="eco-item">
                  <i className="fa-solid fa-tree"></i>
                  <div>
                    <strong>{trees}</strong>
                    <span>Trees Equivalent</span>
                  </div>
                </div>
              </div>

            </div>

          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Calculator;
