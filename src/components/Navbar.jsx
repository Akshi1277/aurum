import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CrownLogo } from './CrownLogo';

const Navbar = ({ onOpenModal }) => {
  const location = useLocation();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isHomePage = location.pathname === '/';
  const isTransparent = !scrolled && isHomePage;

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: isTransparent 
        ? 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 100%)' 
        : 'var(--text-primary)',
      borderBottom: 'none',
      boxShadow: 'none',
      zIndex: 1000,
      padding: '1.25rem 0',
      transition: 'background 0.3s ease, box-shadow 0.3s ease'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <CrownLogo size="medium" dark={true} />
        </Link>
        
        {!isMobile ? (
          <>
            <div style={{ display: 'flex', gap: '2.5rem', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.02em' }}>
              <Link to="/builders" style={{ color: location.pathname === '/builders' ? '#D4AF37' : 'rgba(255, 255, 255, 0.9)', textDecoration: 'none', transition: 'var(--transition-fast)' }}>Top Developers</Link>
              <Link to="/portfolio" style={{ color: location.pathname === '/portfolio' ? '#D4AF37' : 'rgba(255, 255, 255, 0.9)', textDecoration: 'none', transition: 'var(--transition-fast)' }}>Trophy Portfolio</Link>
              <Link to="/cities" style={{ color: location.pathname.startsWith('/cities') ? '#D4AF37' : 'rgba(255, 255, 255, 0.9)', textDecoration: 'none', transition: 'var(--transition-fast)' }}>Mumbai Corridors</Link>
            </div>
            
            <button 
              onClick={() => onOpenModal && onOpenModal('Navbar Schedule Briefing')}
              style={{ 
                padding: '0.6rem 1.4rem', 
                fontSize: '0.75rem', 
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                background: 'transparent', 
                color: '#FFFFFF', 
                fontWeight: 500,
                borderRadius: '2rem',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FFFFFF';
                e.currentTarget.style.color = '#000000';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#FFFFFF';
              }}
            >
              Briefing
              <i className="ph ph-arrow-right" style={{ fontSize: '0.9rem' }}></i>
            </button>
          </>
        ) : (
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}
          >
            <i className={mobileMenuOpen ? "ph ph-x" : "ph ph-list"}></i>
          </button>
        )}
      </div>

      {isMobile && mobileMenuOpen && (
        <div style={{ 
          position: 'absolute', 
          top: '100%', 
          left: 0, 
          right: 0, 
          background: 'var(--text-primary)', 
          display: 'flex', 
          flexDirection: 'column', 
          padding: '1.5rem', 
          gap: '1.5rem', 
          borderTop: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
        }}>
          <Link to="/builders" onClick={() => setMobileMenuOpen(false)} style={{ color: 'white', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 600 }}>Top Developers</Link>
          <Link to="/portfolio" onClick={() => setMobileMenuOpen(false)} style={{ color: 'white', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 600 }}>Trophy Portfolio</Link>
          <Link to="/cities" onClick={() => setMobileMenuOpen(false)} style={{ color: 'white', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 600 }}>Mumbai Corridors</Link>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenModal && onOpenModal('Navbar Schedule Briefing'); }}
            style={{ padding: '0.75rem', background: '#D4AF37', color: 'black', border: 'none', borderRadius: '2rem', fontWeight: 700, marginTop: '0.5rem', cursor: 'pointer' }}
          >
            Schedule Briefing
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
