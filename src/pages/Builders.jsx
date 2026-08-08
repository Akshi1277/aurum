import React from 'react';
import { Link } from 'react-router-dom';
import { buildersData } from '../data';
import { BrandLogo } from '../components/BrandLogo';

const Builders = () => {
  return (
    <main style={{ background: 'var(--bg-secondary)', minHeight: '100vh' }}>
      
      <section className="section-padding" style={{ paddingBottom: '3rem' }}>
        <div className="container reveal-up">
          <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: 600, fontSize: '0.9rem' }}>
            ← Back to Home
          </Link>
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1.5rem' }}>The Directory</span>
          <h1 className="text-hero" style={{ marginBottom: '1.5rem' }}>
            Top Premium Brands.
          </h1>
          <p className="text-lede max-w-65ch" style={{ marginBottom: '4rem' }}>
            We only partner with India's most reputed, Grade-A builders. Every brand listed here has passed our rigorous due diligence for RERA compliance, construction quality, and timely delivery.
          </p>
        </div>
      </section>

      <section style={{ paddingBottom: 'var(--space-macro)' }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
            gap: '2rem' 
          }}>
            {buildersData.map((dev, i) => (
              <Link to={`/builders/${dev.id}`} key={dev.id} className="editorial-card reveal-up" style={{ transitionDelay: `${(i % 4) * 100}ms`, textDecoration: 'none' }}>
                <div className="card-img-wrapper" style={{ height: '280px' }}>
                  <img src={dev.img || '/images/luxury_condo.png'} alt={dev.name} />
                </div>
                <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                      {dev.logo ? (
                        <img 
                          src={dev.logo} 
                          alt={dev.name + " logo"} 
                          style={{ height: '28px', maxWidth: '120px', objectFit: 'contain' }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }} 
                        />
                      ) : (
                        <BrandLogo id={dev.id} name={dev.name} />
                      )}
                      <h3 className="text-title" style={{ fontSize: '1.125rem', margin: 0 }}>{dev.name}</h3>
                    </div>
                    <p className="text-caption" style={{ marginTop: '0.25rem' }}>{dev.location}</p>
                  </div>
                  <i className="ph ph-arrow-up-right" style={{ color: 'var(--text-muted)' }}></i>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
    </main>
  );
};

export default Builders;
