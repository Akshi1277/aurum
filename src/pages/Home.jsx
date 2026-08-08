import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { buildersData } from '../data';
import { BrandLogo } from '../components/BrandLogo';
import { MumbaiInfraMap } from '../components/MumbaiInfraMap';



const TiltCard = ({ children, className, style }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };
  const handleMouseLeave = () => {
    x.set(0); y.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ ...style, rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div style={{ transform: "translateZ(30px)", width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
    </motion.div>
  );
};

// --- Animation Configs ---
const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "tween", ease: "easeOut", duration: 0.6 } }
};
const btnHover = {
  rest: { scale: 1 },
  hover: { scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 10 } },
  tap: { scale: 0.98 }
};
const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: { scale: 1.01, y: -5, transition: { type: "spring", stiffness: 400, damping: 15 } }
};

const Home = ({ onOpenModal }) => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgScale = useTransform(heroScroll, [0, 1], [1, 1.15]);
  const bgY = useTransform(heroScroll, [0, 1], ["0%", "20%"]);
  
  const horizontalRef = useRef(null);
  const motionContainerRef = useRef(null);
  const [scrollRange, setScrollRange] = useState(0);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (motionContainerRef.current) {
        const scrollWidth = motionContainerRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        setScrollRange(scrollWidth - viewportWidth > 0 ? scrollWidth - viewportWidth : 0);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress: horizontalScroll } = useScroll({ target: horizontalRef });
  const horizontalX = useTransform(horizontalScroll, [0, 1], [0, -scrollRange]);
  
  const [heroSearch, setHeroSearch] = useState('');
  const [consultationSuccess, setConsultationSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/portfolio?search=${encodeURIComponent(heroSearch.trim())}`);
    } else {
      navigate('/portfolio');
    }
  };

  const marqueeData = [...buildersData, ...buildersData];

  const faqs = [
    {
      q: "Can NRIs buy residential and commercial property in Mumbai under FEMA?",
      a: "Yes. Under RBI General Permission, NRIs and OCIs can purchase any residential or commercial property in Mumbai (including Bandra, Worli, and South Bombay) without prior RBI approval."
    },
    {
      q: "Which Mumbai micro-markets yield the highest capital appreciation for NRIs?",
      a: "Worli Sea Face and Bandra West (Pali Hill/Bandstand) have recorded +16.8% YoY growth, driven by the Bandra-Worli Sea Link and upcoming coastal road infrastructure."
    },
    {
      q: "How are rental proceeds from Mumbai properties repatriated back to NRE accounts?",
      a: "Rental income is credited to your NRO account. Under Form 15CA/15CB tax certification, up to $1 Million USD per financial year can be repatriated tax-free to your foreign bank account."
    },
    {
      q: "Do I need to visit Mumbai in person to register the sale deed or POA?",
      a: "No. A Power of Attorney (POA) can be executed at the nearest Indian Consulate/Embassy in your country and adjudicated at the Mumbai Stamp Duty Registrar office remotely."
    }
  ];

  return (
    <main style={{ background: 'var(--bg-primary)' }}>
      {/* 1. IMMERSIVE HERO SECTION (MUMBAI SKYLINE) */}
      <section ref={heroRef} style={{ height: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)' }}>
        <motion.div style={{ position: 'absolute', inset: 0, zIndex: 0, scale: bgScale, y: bgY }}>
           <img 
              src="/images/mumbai_hero_skyline_hd.png" 
              alt="Mumbai Skyline" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', 
                objectPosition: 'center'
              }}
            />
        </motion.div>
        
        <div className="container" style={{ position: 'relative', zIndex: 10, width: '100%', paddingTop: '5rem' }}>
          <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
            <motion.span variants={fadeUp} style={{ display: 'inline-block', padding: '0.5rem 1.5rem', background: 'var(--bg-primary)', color: 'var(--text-primary)', borderRadius: '2rem', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.1em', marginBottom: '2rem', textTransform: 'uppercase', border: '1px solid rgba(0,0,0,0.1)' }}>
              Mumbai's Premier NRI Real Estate Advisory
            </motion.span>
            
            <motion.h1 variants={fadeUp} className="text-display" style={{ color: 'white', fontSize: 'clamp(3.5rem, 8vw, 7rem)', lineHeight: 1, marginBottom: '1.5rem', textShadow: '0 8px 30px rgba(0,0,0,0.6), 0 2px 4px rgba(0,0,0,0.8)' }}>
              Curating Mumbai's<br/>Skyline.
            </motion.h1>
            
            <motion.p variants={fadeUp} style={{ color: 'rgba(255,255,255,0.95)', fontSize: '1.5rem', maxWidth: '800px', margin: '0 auto 4rem auto', fontFamily: 'var(--font-body)', fontWeight: 400, textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
              Access coveted luxury allocations from Mumbai's top developer brands across Altamount Road, Worli, Bandra, and BKC.
            </motion.p>
            
            {/* High-Contrast Obsidian Search Bar */}
            <motion.form 
              variants={fadeUp} 
              onSubmit={handleSearchSubmit} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                maxWidth: '750px', 
                margin: '0 auto',
                background: '#0A0A0A',
                borderRadius: '4rem',
                padding: '0.6rem 0.6rem 0.6rem 2rem',
                boxShadow: '0 30px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)'
              }}
            >
              <i className="ph ph-map-pin" style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.4)', marginRight: '1rem' }}></i>
              <input 
                type="text" 
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Search Bandra, Altamount Road, or Lodha..." 
                className="hero-search-solid"
                style={{ 
                  flex: 1, 
                  border: 'none', 
                  outline: 'none', 
                  background: 'transparent', 
                  color: '#FFFFFF', 
                  fontSize: '1.1rem', 
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400
                }} 
              />
              <button 
                type="submit" 
                style={{ 
                  background: '#FFFFFF', 
                  color: '#000000',
                  border: 'none', 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem 2rem',
                  borderRadius: '3rem',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Search
                <i className="ph ph-arrow-right" style={{ fontSize: '1.1rem' }}></i>
              </button>
            </motion.form>
          </motion.div>
        </div>
        
       
      </section>

      {/* 2. MUMBAI TOP DEVELOPERS MARQUEE */}
      <section style={{ background: 'var(--bg-primary)', padding: '4rem 0', borderBottom: 'var(--border-light)', overflow: 'hidden' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="text-caption" style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>Partnered with Mumbai's Top Luxury Developers</span>
        </div>
        
        <div style={{ display: 'flex', overflow: 'hidden', whiteSpace: 'nowrap', width: '100%' }}>
          <div className="animate-marquee" style={{ gap: '4rem', paddingLeft: '4rem', alignItems: 'center' }}>
            {marqueeData.map((builder, idx) => (
              <div key={`${builder.id}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: '150px', height: '50px' }}>
                <img 
                  src={builder.logo} 
                  alt={builder.name} 
                  style={{ maxHeight: '40px', maxWidth: '140px', objectFit: 'contain', filter: 'brightness(0.9)', transition: 'var(--transition-fast)' }} 
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MUMBAI FEATURED ALLOCATIONS */}
      <section ref={horizontalRef} style={{ height: isMobile ? 'auto' : '300vh', position: 'relative', background: 'var(--bg-secondary)', paddingBottom: isMobile ? '4rem' : 0 }}>
        <div style={{ position: isMobile ? 'static' : 'sticky', top: 0, height: isMobile ? 'auto' : '100vh', display: 'flex', alignItems: isMobile ? 'flex-start' : 'center', overflow: 'hidden', paddingTop: isMobile ? '4rem' : '80px', boxSizing: 'border-box' }}>
          
          <motion.div ref={motionContainerRef} style={{ x: isMobile ? 0 : horizontalX, display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '2rem' : '4rem', paddingLeft: '5vw', paddingRight: '5vw', width: isMobile ? '100%' : 'max-content', alignItems: isMobile ? 'stretch' : 'center' }}>
            
            {/* Section Title Block */}
            <div style={{ minWidth: isMobile ? '100%' : '40vw', paddingRight: isMobile ? 0 : '2rem', marginBottom: isMobile ? '2rem' : 0 }}>
              <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem', color: 'var(--accent-terracotta)' }}>Featured Allocations</span>
              <h2 className="text-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', lineHeight: 1.1 }}>Mumbai Trophy Assets.<br/>Vetted for Global Indians.</h2>
            </div>
            
            {/* Lodha Altamount */}
            <Link to="/builders/lodha/projects/altamount" style={{ textDecoration: 'none' }}>
              <TiltCard className="doppelrand-shell" style={{ width: isMobile ? '100%' : '400px', height: isMobile ? 'auto' : '520px', flexShrink: 0 }}>
                <div className="doppelrand-core editorial-card">
                  <div className="card-img-wrapper" style={{ height: '280px', position: 'relative' }}>
                    <img src={buildersData[0].projects[0].img} alt="Lodha Altamount" />
                    <span style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'var(--text-primary)', color: 'var(--bg-primary)', padding: '0.4rem 0.8rem', borderRadius: '2rem', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Billionaires Row</span>
                  </div>
                  <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <BrandLogo id={buildersData[0].id} name={buildersData[0].name} />
                    <h3 className="text-title" style={{ fontSize: '1.5rem', margin: '1rem 0 0.25rem 0' }}>{buildersData[0].projects[0].name}</h3>
                    <p className="text-body" style={{ color: 'var(--text-secondary)' }}>Altamount Road, Mumbai</p>
                    
                    <div style={{ marginTop: 'auto', borderTop: 'var(--border-light)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p className="text-title" style={{ fontSize: '1.5rem', color: 'var(--accent-terracotta)' }}>{buildersData[0].projects[0].price}</p>
                      <span className="btn-icon-wrapper" style={{ background: 'var(--bg-tertiary)' }}><i className="ph ph-arrow-right" style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}></i></span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Link>

            {/* Oberoi Three Sixty West */}
            <Link to="/builders/oberoi/projects/threesixty" style={{ textDecoration: 'none' }}>
              <TiltCard className="doppelrand-shell" style={{ width: isMobile ? '100%' : '400px', height: isMobile ? 'auto' : '520px', flexShrink: 0 }}>
                <div className="doppelrand-core editorial-card">
                  <div className="card-img-wrapper" style={{ height: '280px', position: 'relative' }}>
                    <img src={buildersData[1].projects[0].img} alt="Oberoi Three Sixty West" />
                  </div>
                  <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <BrandLogo id={buildersData[1].id} name={buildersData[1].name} />
                    <h3 className="text-title" style={{ fontSize: '1.5rem', margin: '1rem 0 0.25rem 0' }}>{buildersData[1].projects[0].name}</h3>
                    <p className="text-body" style={{ color: 'var(--text-secondary)' }}>Worli Sea Face, Mumbai</p>
                    
                    <div style={{ marginTop: 'auto', borderTop: 'var(--border-light)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p className="text-title" style={{ fontSize: '1.5rem', color: 'var(--accent-terracotta)' }}>{buildersData[1].projects[0].price}</p>
                      <span className="btn-icon-wrapper" style={{ background: 'var(--bg-tertiary)' }}><i className="ph ph-arrow-right" style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}></i></span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Link>

            {/* Godrej Trees */}
            <Link to="/builders/godrej/projects/trees" style={{ textDecoration: 'none' }}>
              <TiltCard className="doppelrand-shell" style={{ width: isMobile ? '100%' : '400px', height: isMobile ? 'auto' : '520px', flexShrink: 0 }}>
                <div className="doppelrand-core editorial-card">
                  <div className="card-img-wrapper" style={{ height: '280px' }}><img src={buildersData[2].projects[0].img} alt="Godrej Trees" /></div>
                  <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <BrandLogo id={buildersData[2].id} name={buildersData[2].name} />
                    <h3 className="text-title" style={{ fontSize: '1.5rem', margin: '1rem 0 0.25rem 0' }}>{buildersData[2].projects[0].name}</h3>
                    <p className="text-body" style={{ color: 'var(--text-secondary)' }}>Vikhroli, Mumbai</p>
                    
                    <div style={{ marginTop: 'auto', borderTop: 'var(--border-light)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p className="text-title" style={{ fontSize: '1.5rem', color: 'var(--accent-terracotta)' }}>{buildersData[2].projects[0].price}</p>
                      <span className="btn-icon-wrapper" style={{ background: 'var(--bg-tertiary)' }}><i className="ph ph-arrow-right" style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}></i></span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Link>

            {/* Shapoorji Imperial */}
            <Link to="/builders/shapoorji/projects/imperial" style={{ textDecoration: 'none' }}>
              <TiltCard className="doppelrand-shell" style={{ width: isMobile ? '100%' : '400px', height: isMobile ? 'auto' : '520px', flexShrink: 0 }}>
                <div className="doppelrand-core editorial-card">
                  <div className="card-img-wrapper" style={{ height: '280px' }}><img src={buildersData[3].projects[0].img} alt="Shapoorji Imperial" /></div>
                  <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <BrandLogo id={buildersData[3].id} name={buildersData[3].name} />
                    <h3 className="text-title" style={{ fontSize: '1.5rem', margin: '1rem 0 0.25rem 0' }}>{buildersData[3].projects[0].name}</h3>
                    <p className="text-body" style={{ color: 'var(--text-secondary)' }}>Tardeo, Mumbai</p>
                    
                    <div style={{ marginTop: 'auto', borderTop: 'var(--border-light)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p className="text-title" style={{ fontSize: '1.5rem', color: 'var(--accent-terracotta)' }}>{buildersData[3].projects[0].price}</p>
                      <span className="btn-icon-wrapper" style={{ background: 'var(--bg-tertiary)' }}><i className="ph ph-arrow-right" style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}></i></span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Link>
            
            {/* Off-Market Access */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <TiltCard className="doppelrand-shell" style={{ width: isMobile ? '100%' : '400px', height: isMobile ? 'auto' : '520px', flexShrink: 0, padding: 0 }}>
                <div className="doppelrand-core editorial-card" style={{ background: '#111111', color: '#FDFBF7' }}>
                  <div style={{ padding: '3rem 2rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'flex-start' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(201,122,126,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className="ph-light ph-key" style={{ fontSize: '1.5rem', color: 'var(--accent-terracotta)' }}></i>
                      </div>
                    </div>
                    <h3 className="text-display" style={{ fontSize: '2rem', marginBottom: '1rem', color: 'white' }}>Unlock Off-Market.</h3>
                    <p className="text-body" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2.5rem' }}>
                      Exclusive pre-launch allocations in Bandra West, Worli, and BKC. Access reserved for private clients.
                    </p>
                    
                    <button onClick={() => onOpenModal && onOpenModal('Off-Market Mumbai Pre-Launches')} className="btn-primary" style={{ marginTop: 'auto', background: 'var(--accent-terracotta)', color: 'white', padding: '1rem 2rem', width: 'max-content', display: 'inline-flex', alignItems: 'center', gap: '1rem' }}>
                      Request Access
                      <span className="btn-icon-wrapper" style={{ background: 'rgba(255,255,255,0.2)', width: '1.5rem', height: '1.5rem' }}>
                        <i className="ph ph-arrow-right" style={{ fontSize: '0.8rem' }}></i>
                      </span>
                    </button>
                  </div>
                </div>
              </TiltCard>
            </div>

          </motion.div>
        </div>
      </section>

      {/* 4. MUMBAI MICRO-MARKETS */}
      <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
           <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
            <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '5rem' }}>
              <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>Corridors of Power</span>
              <h2 className="text-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)' }}>Mumbai's Prime Micro-Markets.</h2>
            </motion.div>
            
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '2rem' }}>
              
              <motion.div variants={fadeUp}>
                <Link to="/cities/south-mumbai" style={{ textDecoration: 'none' }}>
                  <motion.div variants={cardHover} initial="rest" whileHover="hover" className="editorial-card" style={{ height: '500px', position: 'relative' }}>
                    <img src="/images/mumbai_south_mumbai_mansion.png" alt="South Mumbai" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 60%)', padding: '3rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                      <h3 className="text-display" style={{ color: 'white', fontSize: '2.25rem', marginBottom: '0.5rem' }}>South Mumbai</h3>
                      <p className="text-body" style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem' }}>Altamount Road, Malabar Hill, Tardeo</p>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className="glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'black', fontWeight: 600 }}>Lodha</span>
                        <span className="glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'black', fontWeight: 600 }}>Shapoorji</span>
                        <span className="glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'black', fontWeight: 600 }}>Piramal</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>

              <motion.div variants={fadeUp}>
                <Link to="/cities/worli-bandra" style={{ textDecoration: 'none' }}>
                  <motion.div variants={cardHover} initial="rest" whileHover="hover" className="editorial-card" style={{ height: '500px', position: 'relative' }}>
                    <img src="/images/mumbai_bandra_pali_hill.png" alt="Worli & Bandra" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 60%)', padding: '3rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                      <h3 className="text-display" style={{ color: 'white', fontSize: '2.25rem', marginBottom: '0.5rem' }}>Worli & Bandra</h3>
                      <p className="text-body" style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem' }}>Sea Link Promenade, Pali Hill, Juhu</p>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className="glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'black', fontWeight: 600 }}>Oberoi</span>
                        <span className="glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'black', fontWeight: 600 }}>K Raheja</span>
                        <span className="glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'black', fontWeight: 600 }}>Rustomjee</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>

              <motion.div variants={fadeUp}>
                <Link to="/cities/bkc-powai" style={{ textDecoration: 'none' }}>
                  <motion.div variants={cardHover} initial="rest" whileHover="hover" className="editorial-card" style={{ height: '500px', position: 'relative' }}>
                    <img src="/images/mumbai_bkc_skyline.png" alt="BKC & Powai" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 60%)', padding: '3rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                      <h3 className="text-display" style={{ color: 'white', fontSize: '2.25rem', marginBottom: '0.5rem' }}>BKC & Powai</h3>
                      <p className="text-body" style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem' }}>Financial Hub & Waterfront Townships</p>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className="glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'black', fontWeight: 600 }}>Adani</span>
                        <span className="glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'black', fontWeight: 600 }}>Hiranandani</span>
                        <span className="glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'black', fontWeight: 600 }}>L&T</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. INSTITUTIONAL DUE DILIGENCE */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem', color: 'var(--accent-terracotta)' }}>Risk Management</span>
            <h2 className="text-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)' }}>The Aurum Institutional Standard.</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '2.5rem' }}>
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.08)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--accent-terracotta)' }}>🔍</div>
              <h3 className="text-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Mumbai Title Search</h3>
              <p className="text-body" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                30-year historical title search conducted by tier-1 law firms ensuring 100% litigation-free Mumbai land ownership.
              </p>
            </div>

            <div style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.08)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', color: '#2A9D8F' }}>🛡️</div>
              <h3 className="text-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>MahaRERA Escrow Lock-in</h3>
              <p className="text-body" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Verification of active MahaRERA registration numbers and 70% buyer fund lock-in inside designated project escrow accounts.
              </p>
            </div>

            <div style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.08)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', color: '#0A4D68' }}>🏗️</div>
              <h3 className="text-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Coastal & Quality Clearance</h3>
              <p className="text-body" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                CRZ clearances, sea-facing structural integrity audits, and high-DPI drone construction monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5.5 REMOVED COMPLEX CALCULATOR SECTION FOR STREAMLINED ELEGANCE */}

      {/* 5.6 MUMBAI INFRASTRUCTURE CATALYST MAP */}
      <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <MumbaiInfraMap />
        </div>
      </section>

      {/* 6. MUMBAI COMPARATIVE INVESTMENT TABLE */}
      <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem', color: 'var(--accent-terracotta)' }}>Market Analytics</span>
            <h2 className="text-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)' }}>Mumbai Micro-Market Matrix.</h2>
          </div>

          <div style={{ overflowX: 'auto', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 20px 40px rgba(0,0,0,0.04)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
              <thead>
                <tr style={{ background: 'var(--text-primary)', color: 'white' }}>
                  <th style={{ padding: '1.5rem 2rem' }}>Micro-Market Corridor</th>
                  <th style={{ padding: '1.5rem 2rem' }}>Avg Rate / sq.ft.</th>
                  <th style={{ padding: '1.5rem 2rem' }}>YoY Growth</th>
                  <th style={{ padding: '1.5rem 2rem' }}>NRI Yield</th>
                  <th style={{ padding: '1.5rem 2rem' }}>Primary Developers</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                  <td style={{ padding: '1.5rem 2rem', fontWeight: 700 }}>South Mumbai (Altamount / Malabar Hill)</td>
                  <td style={{ padding: '1.5rem 2rem' }}>₹75,000 - ₹1,20,000</td>
                  <td style={{ padding: '1.5rem 2rem', color: '#2A9D8F', fontWeight: 700 }}>+14.2% YoY</td>
                  <td style={{ padding: '1.5rem 2rem' }}>3.8% - 4.5%</td>
                  <td style={{ padding: '1.5rem 2rem' }}>Lodha, Shapoorji, Piramal</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', background: 'var(--bg-secondary)' }}>
                  <td style={{ padding: '1.5rem 2rem', fontWeight: 700 }}>Worli Sea Face & Bandra West</td>
                  <td style={{ padding: '1.5rem 2rem' }}>₹55,000 - ₹90,000</td>
                  <td style={{ padding: '1.5rem 2rem', color: '#2A9D8F', fontWeight: 700 }}>+16.8% YoY</td>
                  <td style={{ padding: '1.5rem 2rem' }}>4.2% - 5.1%</td>
                  <td style={{ padding: '1.5rem 2rem' }}>Oberoi Realty, K Raheja, Rustomjee</td>
                </tr>
                <tr>
                  <td style={{ padding: '1.5rem 2rem', fontWeight: 700 }}>BKC Periphery & Powai Lakefront</td>
                  <td style={{ padding: '1.5rem 2rem' }}>₹38,000 - ₹60,000</td>
                  <td style={{ padding: '1.5rem 2rem', color: '#2A9D8F', fontWeight: 700 }}>+15.1% YoY</td>
                  <td style={{ padding: '1.5rem 2rem' }}>4.8% - 5.5%</td>
                  <td style={{ padding: '1.5rem 2rem' }}>Adani Realty, Hiranandani, L&T</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. GLOBAL NRI TESTIMONIAL SHOWCASE */}
      <section className="section-padding" style={{ background: '#0A0A0A', color: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span className="text-eyebrow" style={{ color: 'var(--accent-terracotta)', display: 'block', marginBottom: '1rem' }}>Global Trust</span>
            <h2 className="text-display" style={{ color: 'white', fontSize: 'clamp(2.5rem, 4vw, 4rem)' }}>Acquired from Afar.</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: '3rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ color: '#D4AF37', fontSize: '1.25rem', marginBottom: '1.5rem' }}>★★★★★</div>
              <p className="text-body" style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.7 }}>
                "Aurum Estates handled my Lodha Altamount acquisition in South Mumbai entirely from London. Their legal team coordinated the POA attestation at the High Commission effortlessly."
              </p>
              <div>
                <h4 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'white' }}>Dr. Rajesh Shah</h4>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Cardiologist, London UK • Lodha Altamount Buyer</p>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ color: '#D4AF37', fontSize: '1.25rem', marginBottom: '1.5rem' }}>★★★★★</div>
              <p className="text-body" style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.7 }}>
                "The weekly drone construction walkthroughs of Oberoi Three Sixty West in Worli gave me complete peace of mind. Truly institutional service for Mumbai expats."
              </p>
              <div>
                <h4 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'white' }}>Anita & Vivek Kapoor</h4>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Tech Executives, San Francisco USA • Oberoi Buyer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NRI FAQ ACCORDION SECTION */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem', color: 'var(--accent-terracotta)' }}>Legal Clarity</span>
            <h2 className="text-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)' }}>Frequently Asked Questions.</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {faqs.map((faq, index) => (
              <div 
                key={index}
                style={{ 
                  background: 'white', 
                  borderRadius: 'var(--radius-md)', 
                  border: '1px solid rgba(0,0,0,0.08)',
                  overflow: 'hidden'
                }}
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  style={{
                    width: '100%',
                    padding: '1.75rem 2rem',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <span>{faq.q}</span>
                  <span style={{ fontSize: '1.5rem', color: 'var(--accent-terracotta)' }}>
                    {openFaq === index ? '−' : '+'}
                  </span>
                </button>

                {openFaq === index && (
                  <div style={{ padding: '0 2rem 2rem 2rem', color: 'var(--text-secondary)', lineHeight: 1.7, borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1.5rem' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. THE NRI ADVISORY DESK FORM */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
        <div className="container">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(12, 1fr)', gap: '4rem', alignItems: 'center' }}>
              
              <motion.div variants={fadeUp} style={{ gridColumn: isMobile ? '1 / -1' : 'span 5' }}>
                <span className="text-eyebrow" style={{ color: 'var(--accent-terracotta)', marginBottom: '1rem', display: 'block' }}>The Mumbai NRI Concierge</span>
                <h2 className="text-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', lineHeight: 1.1, marginBottom: '2rem', color: 'var(--text-primary)' }}>Acquire Mumbai real estate from afar.</h2>
                <p className="text-body" style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: '3rem' }}>
                  Our dedicated Mumbai NRI desk handles cross-border transactions, MahaRERA due diligence, and remote property management seamlessly.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <i className="ph ph-scales" style={{ fontSize: '2.5rem', color: 'var(--accent-terracotta)' }}></i>
                    <div>
                      <h4 className="text-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>MahaRERA & Tax Compliance</h4>
                      <p className="text-caption" style={{ color: 'var(--text-muted)' }}>Seamless NRE/NRO fund routing, 15CA/15CB tax certificates, and repatriation.</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <i className="ph ph-video-camera" style={{ fontSize: '2.5rem', color: 'var(--accent-terracotta)' }}></i>
                    <div>
                      <h4 className="text-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Virtual Site Briefings</h4>
                      <p className="text-caption" style={{ color: 'var(--text-muted)' }}>4K drone videography and live remote walkthroughs of Worli, Bandra & BKC developments.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Elevated Lead Capture Form */}
              <motion.div variants={fadeUp} style={{ gridColumn: isMobile ? '1 / -1' : 'span 7' }}>
                <div style={{ background: 'white', border: '1px solid rgba(0,0,0,0.1)', padding: '4rem', borderRadius: 'var(--radius-lg)', boxShadow: '0 30px 60px rgba(0,0,0,0.06)' }}>
                  <h3 className="text-title" style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--text-primary)' }}>Request a Private Consultation</h3>
                  
                  {consultationSuccess ? (
                    <div style={{ background: 'rgba(42,157,143,0.15)', border: '1px solid #2A9D8F', padding: '2rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                      <h4 style={{ color: '#2A9D8F', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Request Confirmed!</h4>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Our Director of Mumbai Real Estate will reach out to you within 2 hours.</p>
                    </div>
                  ) : (
                    <form onSubmit={(e) => { e.preventDefault(); setConsultationSuccess(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <input className="hardened-input" type="text" required placeholder="Full Name" />
                        <input className="hardened-input" type="email" required placeholder="Email Address" />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <input className="hardened-input" type="tel" required placeholder="Phone / WhatsApp Number" />
                        <select className="hardened-input">
                          <option style={{ background: 'white', color: 'black' }}>United States</option>
                          <option style={{ background: 'white', color: 'black' }}>United Kingdom</option>
                          <option style={{ background: 'white', color: 'black' }}>UAE / Dubai</option>
                          <option style={{ background: 'white', color: 'black' }}>Singapore</option>
                          <option style={{ background: 'white', color: 'black' }}>Canada</option>
                        </select>
                      </div>
                      <button type="submit" className="btn-primary" style={{ padding: '1.25rem', justifyContent: 'center', background: 'var(--text-primary)', color: 'white', marginTop: '1rem' }}>
                        Request Private Consultation →
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* 10. GRAND PRE-FOOTER INSTITUTIONAL STATS BANNER */}
      <section style={{ background: '#0F172A', color: 'white', padding: '6rem 0', borderTop: '1px solid rgba(212, 175, 55, 0.3)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center', marginBottom: '4rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '3rem' }}>
            <div>
              <p style={{ fontSize: '3.25rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: '#D4AF37' }}>₹2,500+ Cr</p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.5rem' }}>Transaction Volume</p>
            </div>
            <div>
              <p style={{ fontSize: '3.25rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: '#D4AF37' }}>450+</p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.5rem' }}>NRI Families Served</p>
            </div>
            <div>
              <p style={{ fontSize: '3.25rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: '#D4AF37' }}>100%</p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.5rem' }}>MahaRERA Compliant</p>
            </div>
            <div>
              <p style={{ fontSize: '3.25rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: '#D4AF37' }}>0 Days</p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.5rem' }}>FEMA Litigation Record</p>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <h2 className="text-display" style={{ color: 'white', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
              Ready to Build Your Mumbai Real Estate Legacy?
            </h2>
            <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.85)', maxWidth: '700px', margin: '0 auto 3rem auto', fontWeight: 300 }}>
              Schedule a 1-on-1 private consultation with our Director of Mumbai Real Estate.
            </p>
            <button 
              onClick={() => onOpenModal && onOpenModal('Pre-Footer Legacy CTA')}
              className="btn-primary" 
              style={{ background: '#D4AF37', color: 'black', padding: '1.25rem 3.5rem', fontSize: '1.1rem', fontWeight: 700 }}
            >
              Reserve Private Consultation
            </button>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Home;
