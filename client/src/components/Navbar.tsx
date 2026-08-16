import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight, Menu, X } from "lucide-react";

export function CrownMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 32 28" aria-hidden="true" focusable="false">
      <path d="M3 22.5 6.6 8.2l7.2 6.1L16 4.7l2.2 9.6 7.2-6.1L29 22.5H3Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M5.4 24.5h21.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="6.6" cy="8.2" r="1.2" fill="currentColor" />
      <circle cx="16" cy="4.7" r="1.2" fill="currentColor" />
      <circle cx="25.4" cy="8.2" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // If not on home page, the topbar should probably always have a solid background
  // to avoid colliding with page content. We can add a 'solid' class or just rely on 'scrolled'.
  // But for this cinematic design, the global background is dark anyway, so it should be fine.
  const isHome = location === "/";
  const forceSolid = !isHome;

  return (
    <header className={`topbar ${(scrolled || forceSolid) ? "scrolled" : ""}`}>
      <div className="container topbar-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {!isHome && (
            <button 
              onClick={() => window.history.back()}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '6px', 
                color: 'var(--gold-soft)', background: 'transparent', border: '1px solid rgba(199, 163, 90, 0.3)', 
                padding: '6px 14px', borderRadius: '30px', cursor: 'pointer', fontSize: '10px', 
                textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'all 0.2s ease',
                fontFamily: 'inherit'
              }}
              onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(199, 163, 90, 0.1)'; e.currentTarget.style.color = 'var(--gold)'; }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gold-soft)'; }}
            >
              <ArrowLeft size={12} /> Back
            </button>
          )}
          <Link className="wordmark" href="/" aria-label="Aurum Estates home">
            <CrownMark />
            <span>Aurum Estates.</span>
          </Link>
        </div>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Primary navigation">
          <Link href="/builders">Top Developers</Link>
          <Link href="/portfolio">Trophy Portfolio</Link>
          <Link href="/cities">Mumbai Corridors</Link>
        </nav>
        <Link className="header-cta" href="/#consultation"><span /> Briefing <ArrowRight size={13} /></Link>
        <button className="menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
