import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const NriYieldCalculator = ({ onOpenModal }) => {
  const [investmentCr, setInvestmentCr] = useState(10); // ₹10 Cr default
  const [currency, setCurrency] = useState('USD');
  const [holdingYears, setHoldingYears] = useState(5);

  const FX_RATES = {
    USD: { rate: 84.5, symbol: '$' },
    GBP: { rate: 107.2, symbol: '£' },
    AED: { rate: 23.0, symbol: 'AED ' },
    SGD: { rate: 63.8, symbol: 'S$' },
    EUR: { rate: 91.5, symbol: '€' }
  };

  const curr = FX_RATES[currency];
  const totalInr = investmentCr * 10000000; // in Rupees
  const totalFx = Math.round(totalInr / curr.rate);
  
  // Financial projections
  const annualRentalYieldPercent = 4.5;
  const annualRentalInr = Math.round(totalInr * (annualRentalYieldPercent / 100));
  const annualRentalFx = Math.round(annualRentalInr / curr.rate);

  const appreciationRatePercent = 14.5; // compounding YoY
  const projectedValueInr = Math.round(totalInr * Math.pow(1 + appreciationRatePercent / 100, holdingYears));
  const projectedValueFx = Math.round(projectedValueInr / curr.rate);

  const totalReturnInr = projectedValueInr - totalInr + (annualRentalInr * holdingYears);
  const totalReturnFx = Math.round(totalReturnInr / curr.rate);

  return (
    <div style={{
      background: '#0D0D0D',
      color: 'white',
      borderRadius: 'var(--radius-lg)',
      padding: '3.5rem 3rem',
      border: '1px solid rgba(212, 175, 55, 0.2)',
      boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Accent Glow */}
      <div style={{
        position: 'absolute',
        top: '-100px',
        right: '-100px',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(0,0,0,0) 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '3rem', alignItems: 'center' }}>
        
        {/* Left Controls */}
        <div style={{ gridColumn: 'span 6' }}>
          <span style={{ color: '#D4AF37', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem' }}>
            NRI Financial Suite
          </span>
          <h3 className="text-title" style={{ fontSize: '2.25rem', color: 'white', marginBottom: '1rem', lineHeight: 1.2 }}>
            Mumbai Luxury Yield & ROI Estimator
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            Calculate capital growth, rental returns, and tax-free FEMA repatriation projections tailored to your home currency.
          </p>

          {/* Controls Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            
            {/* Currency Selector */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem', fontWeight: 600 }}>
                Select Your Home Currency
              </label>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {Object.keys(FX_RATES).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    style={{
                      flex: 1,
                      padding: '0.65rem 0',
                      background: currency === c ? '#D4AF37' : 'rgba(255,255,255,0.05)',
                      color: currency === c ? 'black' : 'white',
                      border: currency === c ? '1px solid #D4AF37' : '1px solid rgba(255,255,255,0.12)',
                      borderRadius: 'var(--radius-sm)',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Investment Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Target Investment Capital</span>
                <span style={{ fontWeight: 700, color: '#D4AF37' }}>
                  ₹{investmentCr} Cr ({curr.symbol}{totalFx.toLocaleString()})
                </span>
              </div>
              <input
                type="range"
                min="3"
                max="50"
                step="1"
                value={investmentCr}
                onChange={(e) => setInvestmentCr(Number(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: '#D4AF37',
                  cursor: 'pointer'
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.25rem' }}>
                <span>₹3 Cr ($350k)</span>
                <span>₹25 Cr ($3M)</span>
                <span>₹50 Cr ($6M)</span>
              </div>
            </div>

            {/* Holding Horizon */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem', fontWeight: 600 }}>
                Investment Time Horizon
              </label>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {[3, 5, 7, 10].map((y) => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => setHoldingYears(y)}
                    style={{
                      flex: 1,
                      padding: '0.65rem 0',
                      background: holdingYears === y ? 'white' : 'rgba(255,255,255,0.05)',
                      color: holdingYears === y ? 'black' : 'white',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: 'var(--radius-sm)',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontSize: '0.875rem'
                    }}
                  >
                    {y} Years
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Financial Projections Dashboard */}
        <div style={{ gridColumn: 'span 6' }}>
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 'var(--radius-md)',
            padding: '2.5rem'
          }}>
            <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>
              Projected Returns ({holdingYears}-Year Horizon)
            </h4>

            {/* Projection Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1rem' }}>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>Est. Portfolio Asset Value</p>
                  <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>Compounded @ +14.5% YoY</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '1.35rem', fontWeight: 700, color: 'white' }}>₹{(projectedValueInr / 10000000).toFixed(2)} Cr</p>
                  <p style={{ fontSize: '0.85rem', color: '#D4AF37', fontWeight: 600 }}>{curr.symbol}{projectedValueFx.toLocaleString()}</p>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1rem' }}>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>Total Cumulative Rental Income</p>
                  <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>Gross Yield @ 4.5% p.a.</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '1.35rem', fontWeight: 700, color: '#2A9D8F' }}>+₹{((annualRentalInr * holdingYears) / 10000000).toFixed(2)} Cr</p>
                  <p style={{ fontSize: '0.85rem', color: '#2A9D8F', fontWeight: 600 }}>+{curr.symbol}{(annualRentalFx * holdingYears).toLocaleString()}</p>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
                <div>
                  <p style={{ fontSize: '0.95rem', fontWeight: 700, color: '#D4AF37' }}>Net Projected Wealth Gain</p>
                  <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>Total ROI Capital Appreciation + Rental</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '1.6rem', fontWeight: 800, color: '#D4AF37' }}>+₹{(totalReturnInr / 10000000).toFixed(2)} Cr</p>
                  <p style={{ fontSize: '0.9rem', color: '#D4AF37', fontWeight: 700 }}>+{curr.symbol}{totalReturnFx.toLocaleString()}</p>
                </div>
              </div>

              <div style={{ background: 'rgba(212, 175, 55, 0.08)', border: '1px solid rgba(212, 175, 55, 0.2)', padding: '1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.25rem' }}>⚖️</span>
                <span><strong>FEMA Compliant:</strong> Up to $1,000,000 USD per financial year fully repatriable tax-free under Form 15CA/15CB.</span>
              </div>

            </div>

            <button
              onClick={() => onOpenModal && onOpenModal(`Yield Calculation: ₹${investmentCr} Cr (${currency})`)}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '2rem', padding: '1.1rem', background: '#D4AF37', color: 'black', fontWeight: 700 }}
            >
              Export Personalized NRI Investment Structuring Sheet →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
