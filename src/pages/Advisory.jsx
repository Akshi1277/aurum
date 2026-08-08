import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Advisory = () => {
  const [consultationBooked, setConsultationBooked] = useState(false);

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      
      {/* Hero */}
      <section className="section-padding" style={{ background: '#0A0A0A', color: 'white', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container reveal-up">
          <Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', opacity: 0.8, fontWeight: 600, fontSize: '0.9rem' }}>
            ← Back to Home
          </Link>
          <span className="text-eyebrow" style={{ color: 'var(--accent-terracotta)', display: 'block', marginBottom: '1.5rem' }}>Global Desk</span>
          <h1 className="text-display" style={{ color: 'white', fontSize: 'clamp(3rem, 6vw, 5.5rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            NRI Real Estate Advisory &<br/>FEMA Compliance Desk.
          </h1>
          <p className="text-lede max-w-65ch" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Seamless cross-border acquisition, NRE/NRO fund routing, tax optimization, and 100% remote property management for NRIs globally.
          </p>
        </div>
      </section>

      {/* 4 Pillars of Advisory */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem', color: 'var(--accent-terracotta)' }}>Core Services</span>
            <h2 className="text-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)' }}>Structured for Remote Ownership.</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '3rem' }}>
            <div style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(0,0,0,0.08)' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(230,57,70,0.1)', color: 'var(--accent-terracotta)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
                ⚖️
              </div>
              <h3 className="text-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>FEMA & RBI Regulatory Guidance</h3>
              <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Complete legal clarity on NRI property acquisition under the Foreign Exchange Management Act (FEMA). We handle Power of Attorney (POA) drafting, embassy attestation, and tax clearance certificates.
              </p>
            </div>

            <div style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(0,0,0,0.08)' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(42,157,143,0.1)', color: '#2A9D8F', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
                🏦
              </div>
              <h3 className="text-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>NRE / NRO Fund Routing & Repatriation</h3>
              <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Structured banking setups for inward remittances, 195/197 Form 15CA/15CB certificates, and seamless capital repatriation back to your home country up to $1M USD annually.
              </p>
            </div>

            <div style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(0,0,0,0.08)' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(10,77,104,0.1)', color: '#0A4D68', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
                📹
              </div>
              <h3 className="text-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Live Virtual Site Audits & Drones</h3>
              <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Weekly 4K drone videography and live 360-degree interactive walkthroughs of your property’s construction progress, so you never need to take a flight to inspect.
              </p>
            </div>

            <div style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(0,0,0,0.08)' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(184,134,11,0.1)', color: '#B8860B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
                🔑
              </div>
              <h3 className="text-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>End-to-End Asset Management</h3>
              <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Handover inspection, interior fit-outs with premium design partners, tenant onboarding, rent collection into NRO accounts, and maintenance handling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Book Consultation Form */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ background: 'var(--bg-secondary)', padding: '4rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(0,0,0,0.1)' }}>
            <h2 className="text-title" style={{ fontSize: '2.25rem', marginBottom: '1rem', textAlign: 'center' }}>
              Speak to an NRI Legal Specialist
            </h2>
            <p className="text-body" style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
              Schedule a 1-on-1 private Zoom briefing with our Chief Advisory Legal Officer.
            </p>

            {consultationBooked ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                <h3 className="text-title" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Consultation Reserved!</h3>
                <p className="text-body" style={{ color: 'var(--text-secondary)' }}>
                  Our advisory team has sent a calendar invite and FEMA preparation checklist to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setConsultationBooked(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <input type="text" required placeholder="Full Name" style={{ padding: '1rem', border: '1px solid rgba(0,0,0,0.15)', background: 'white' }} />
                  <input type="email" required placeholder="Email Address" style={{ padding: '1rem', border: '1px solid rgba(0,0,0,0.15)', background: 'white' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <input type="tel" required placeholder="WhatsApp Number" style={{ padding: '1rem', border: '1px solid rgba(0,0,0,0.15)', background: 'white' }} />
                  <select style={{ padding: '1rem', border: '1px solid rgba(0,0,0,0.15)', background: 'white' }}>
                    <option>United States (EST/PST)</option>
                    <option>United Kingdom (GMT)</option>
                    <option>UAE / Middle East (GST)</option>
                    <option>Singapore / HK (SGT)</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary" style={{ padding: '1.25rem', justifyContent: 'center', marginTop: '1rem' }}>
                  Book Advisory Zoom Call
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </main>
  );
};

export default Advisory;
