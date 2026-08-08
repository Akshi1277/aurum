import React from 'react';
import { Link } from 'react-router-dom';
import { CrownLogo } from './CrownLogo';

const Footer = ({ onOpenModal }) => {
  return (
    <footer style={{
      background: 'var(--text-primary)',
      color: 'var(--bg-primary)',
      padding: 'var(--space-macro) 0 var(--space-lg) 0'
    }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '4rem',
          marginBottom: '4rem'
        }}>
          <div>
            <div style={{ marginBottom: '1.5rem' }}>
              <CrownLogo size="large" dark={true} />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', maxWidth: '300px' }}>
              Curating India's finest real estate for the global Indian. Transparent, seamless, and entirely remote.
            </p>
          </div>
          
          <div>
            <h4 style={{ color: 'var(--bg-primary)', marginBottom: '1.5rem', fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Explore</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Link to="/" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Home</Link>
              <Link to="/builders" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Top Developers</Link>
              <Link to="/portfolio" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Trophy Portfolio</Link>
              <Link to="/cities" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>City Market Guides</Link>
              <Link to="/advisory" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>NRI Advisory Desk</Link>
            </div>
          </div>
          
          <div>
            <h4 style={{ color: 'var(--bg-primary)', marginBottom: '1.5rem', fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Connect</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button 
                onClick={() => onOpenModal && onOpenModal('Footer Virtual Consultation')}
                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', textAlign: 'left', cursor: 'pointer', padding: 0, fontSize: '1rem' }}
              >
                Virtual Consultation
              </button>
              <a href="mailto:hello@aurumestates.in" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>hello@aurumestates.in</a>
              <a href="tel:+919876543210" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>+91 98765 43210</a>
            </div>
          </div>
        </div>
        
        <div style={{ 
          borderTop: '1px solid rgba(255,255,255,0.1)', 
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '0.75rem'
        }}>
          <p>© {new Date().getFullYear()} Aurum Estates India. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <Link to="/advisory" style={{ color: 'inherit', textDecoration: 'none' }}>FEMA Compliance</Link>
            <Link to="/advisory" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
