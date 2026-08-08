import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { citiesData, buildersData } from '../data';

const Cities = () => {
  const { cityId } = useParams();
  
  const currentCity = cityId 
    ? citiesData.find(c => c.id === cityId) || citiesData[0] 
    : null;

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      
      {currentCity ? (
        <>
          {/* City Detail View */}
          <section style={{ height: '65vh', position: 'relative', background: '#000' }}>
            <img 
              src={currentCity.img} 
              alt={currentCity.name} 
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.65 }} 
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
              display: 'flex',
              alignItems: 'flex-end',
              paddingBottom: '4rem'
            }}>
              <div className="container">
                <Link to="/cities" style={{ color: 'white', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', opacity: 0.8 }} className="text-caption">
                  ← Back to All Cities
                </Link>
                <span className="text-eyebrow" style={{ color: 'var(--accent-terracotta)', display: 'block', marginBottom: '0.5rem' }}>Luxury City Guide</span>
                <h1 className="text-display" style={{ color: 'white', fontSize: 'clamp(3rem, 6vw, 5rem)', marginBottom: '1rem' }}>{currentCity.name}</h1>
                <p className="text-lede max-w-65ch" style={{ color: 'rgba(255,255,255,0.85)' }}>{currentCity.tagline}</p>
              </div>
            </div>
          </section>

          {/* Stats Bar */}
          <section style={{ background: 'var(--text-primary)', color: 'white', padding: '2.5rem 0' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', textAlign: 'center' }}>
              <div>
                <span className="text-caption" style={{ color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>YoY Appreciation</span>
                <h3 className="text-display" style={{ color: '#D4AF37', fontSize: '2.5rem', marginTop: '0.5rem' }}>{currentCity.appreciation}</h3>
              </div>
              <div>
                <span className="text-caption" style={{ color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Average Luxury Rate</span>
                <h3 className="text-display" style={{ color: 'white', fontSize: '2.5rem', marginTop: '0.5rem' }}>{currentCity.avgPrice}</h3>
              </div>
              <div>
                <span className="text-caption" style={{ color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Institutional Grade</span>
                <h3 className="text-display" style={{ color: 'white', fontSize: '2.5rem', marginTop: '0.5rem' }}>Grade-A AAA</h3>
              </div>
            </div>
          </section>

          {/* Market Intelligence & Micro-Markets */}
          <section className="section-padding">
            <div className="container">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '5rem' }}>
                <div>
                  <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem', color: 'var(--accent-terracotta)' }}>Market Dynamics</span>
                  <h2 className="text-title" style={{ fontSize: '2.25rem', marginBottom: '1.5rem' }}>Investment Outlook</h2>
                  <p className="text-body" style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {currentCity.description}
                  </p>
                </div>

                <div>
                  <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem', color: 'var(--accent-terracotta)' }}>Corridors of Power</span>
                  <h2 className="text-title" style={{ fontSize: '2.25rem', marginBottom: '1.5rem' }}>Prime Micro-Markets</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {currentCity.micromarkets.map((m, idx) => (
                      <div key={idx} style={{ background: 'var(--bg-primary)', padding: '1.25rem 1.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(0,0,0,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="text-title" style={{ fontSize: '1.1rem' }}>{m}</span>
                        <span className="text-caption" style={{ color: 'var(--accent-terracotta)', fontWeight: 600 }}>High Demand</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Projects Link */}
              <div style={{ textAlign: 'center', background: 'var(--bg-primary)', padding: '4rem 2rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(0,0,0,0.08)' }}>
                <h3 className="text-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Explore {currentCity.name} Allocations</h3>
                <p className="text-body" style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Browse curated properties in {currentCity.name} from top developers.</p>
                <Link to={`/portfolio?city=${currentCity.id}`} className="btn-primary" style={{ display: 'inline-flex' }}>
                  View {currentCity.name} Portfolio →
                </Link>
              </div>
            </div>
          </section>
        </>
      ) : (
        /* All Cities Overview */
        <section className="section-padding">
          <div className="container">
            <div className="reveal-up" style={{ textAlign: 'center', marginBottom: '5rem' }}>
              <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: 600, fontSize: '0.9rem' }}>
                ← Back to Home
              </Link>
              <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1.5rem', color: 'var(--accent-terracotta)' }}>Geographic Intelligence</span>
              <h1 className="text-hero" style={{ marginBottom: '1.5rem' }}>India's High-Yield Metros.</h1>
              <p className="text-lede max-w-65ch" style={{ margin: '0 auto' }}>
                Select a metropolis to explore micro-market appreciation stats, prime corridors, and luxury developer portfolios.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }}>
              {citiesData.map((city) => (
                <Link 
                  to={`/cities/${city.id}`} 
                  key={city.id}
                  className="editorial-card reveal-up"
                  style={{ textDecoration: 'none', color: 'inherit', height: '520px', position: 'relative' }}
                >
                  <img src={city.img} alt={city.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                    <span style={{ color: '#D4AF37', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                      {city.appreciation}
                    </span>
                    <h2 className="text-display" style={{ color: 'white', fontSize: '2.5rem', marginBottom: '0.5rem' }}>{city.name}</h2>
                    <p className="text-body" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>{city.tagline}</p>
                    <span className="btn-secondary" style={{ background: 'white', color: 'black', alignSelf: 'flex-start', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                      Explore Market Guide →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

    </main>
  );
};

export default Cities;
