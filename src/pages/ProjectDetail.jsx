import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { buildersData } from '../data';

const ProjectDetail = ({ onOpenModal }) => {
  const { id, projectId } = useParams();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeLayout, setActiveLayout] = useState(0);
  
  const builder = buildersData.find(d => d.id === id);
  const project = builder?.projects?.find(p => p.id === projectId);

  const layouts = [
    { name: '3 BHK Grand Suite', sqft: '2,400 sq.ft.', price: '₹14.5 Cr', features: ['Private Elevator Lobby', '11.5 ft Ceiling Height', 'Italian Marble Flooring', '3 Dedicated Car Parks'] },
    { name: '4 BHK Master Residence', sqft: '4,200 sq.ft.', price: '₹24.0 Cr', features: ['Wrap-around Sea View Balcony', 'Staff Quarters & Service Entry', 'Poggenpohl Modular Kitchen', '4 Dedicated Car Parks'] },
    { name: '5 BHK Duplex Penthouse', sqft: '7,500 sq.ft.', price: '₹48.0 Cr', features: ['Private Infinity Lap Pool', 'Double-Height Living Room', 'Master Suite with Plunge Pool', '6 Dedicated Car Parks'] }
  ];

  if (!project) {
    return <div className="container section-padding">Project not found</div>;
  }

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      
      {/* Project Hero */}
      <section style={{ height: '80vh', position: 'relative' }}>
        <img 
          src={project.img} 
          alt={project.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)',
          display: 'flex',
          alignItems: 'flex-end',
          paddingBottom: '5rem'
        }}>
          <div className="container">
            <Link to={`/builders/${id}`} style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', opacity: 0.8 }} className="text-caption">
              <i className="ph ph-arrow-left"></i> Back to {builder.name}
            </Link>
            <h1 className="text-hero" style={{ color: 'white', marginBottom: '1rem' }}>{project.name}</h1>
            <p className="text-lede" style={{ color: 'rgba(255,255,255,0.8)' }}>
              {project.location}
            </p>
          </div>
        </div>
      </section>

      {/* Project Details & Lead Capture */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>
            
            <div className="reveal-up">
              <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1.5rem' }}>About The Project</span>
              <p className="text-body max-w-65ch" style={{ fontSize: '1.25rem', marginBottom: '3rem' }}>
                {project.description}
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', borderTop: '1px solid rgba(26,26,26,0.1)', paddingTop: '2rem' }}>
                <div>
                  <h4 className="text-caption" style={{ textTransform: 'uppercase', marginBottom: '0.5rem' }}>Starting Price</h4>
                  <p className="text-title">{project.price}</p>
                </div>
                <div>
                  <h4 className="text-caption" style={{ textTransform: 'uppercase', marginBottom: '0.5rem' }}>Status</h4>
                  <p className="text-title">Ready / Under Construction</p>
                </div>
              </div>

              {/* Interactive Architectural Floorplan & Unit Specs Inspector */}
              <div style={{ marginTop: '4rem', background: 'var(--bg-secondary)', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(0,0,0,0.08)' }}>
                <h3 className="text-title" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Architectural Floorplan & Specifications</h3>
                <p className="text-body" style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Select a residence layout to inspect specs and pricing breakdown.</p>
                
                {/* Layout Selector Tabs */}
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                  {layouts.map((ly, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveLayout(idx)}
                      style={{
                        flex: 1,
                        padding: '1rem',
                        background: activeLayout === idx ? 'var(--text-primary)' : 'white',
                        color: activeLayout === idx ? 'white' : 'var(--text-primary)',
                        border: '1px solid rgba(0,0,0,0.1)',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textAlign: 'center'
                      }}
                    >
                      {ly.name}
                    </button>
                  ))}
                </div>

                {/* Specs Box */}
                <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.08)', paddingBottom: '1rem' }}>
                    <div>
                      <h4 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{layouts[activeLayout].name}</h4>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Carpet Area: {layouts[activeLayout].sqft}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Est. Ticket Size</p>
                      <p className="text-title" style={{ fontSize: '1.75rem', color: 'var(--accent-terracotta)' }}>{layouts[activeLayout].price}</p>
                    </div>
                  </div>

                  <p style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Key Residence Highlights:</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {layouts[activeLayout].features.map((feat, fidx) => (
                      <div key={fidx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        <span style={{ color: '#2A9D8F', fontWeight: 700 }}>✓</span> {feat}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Lead Capture Form */}
            <div className="reveal-up" style={{ transitionDelay: '200ms' }}>
              <div style={{ 
                background: 'var(--bg-secondary)', 
                padding: '3rem 2rem', 
                border: '1px solid rgba(26,26,26,0.1)',
                position: 'sticky',
                top: '100px'
              }}>
                <h3 className="text-title" style={{ marginBottom: '0.5rem' }}>Express Interest</h3>
                <p className="text-caption" style={{ marginBottom: '2rem' }}>Our NRI experts will get back to you shortly with floor plans and availability.</p>
                
                {formSubmitted ? (
                  <div style={{ background: 'rgba(42,157,143,0.1)', border: '1px solid #2A9D8F', padding: '1.5rem', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                    <h4 style={{ color: '#2A9D8F', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Details Requested!</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Brochure and pricing sheet sent to your email.</p>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <input type="text" required placeholder="Full Name" style={{ width: '100%', padding: '1rem', border: '1px solid rgba(26,26,26,0.2)', fontFamily: 'var(--font-body)', background: 'white' }} />
                    <input type="email" required placeholder="Email Address" style={{ width: '100%', padding: '1rem', border: '1px solid rgba(26,26,26,0.2)', fontFamily: 'var(--font-body)', background: 'white' }} />
                    <input type="tel" required placeholder="Phone Number" style={{ width: '100%', padding: '1rem', border: '1px solid rgba(26,26,26,0.2)', fontFamily: 'var(--font-body)', background: 'white' }} />
                    <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                      Request Floor Plans
                    </button>
                    <button 
                      type="button" 
                      onClick={() => onOpenModal && onOpenModal(`Virtual Tour: ${project.name}`)}
                      className="btn-secondary" 
                      style={{ width: '100%', justifyContent: 'center', background: 'white' }}
                    >
                      Schedule Virtual Walkthrough 📹
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default ProjectDetail;
