import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { buildersData } from '../data';

const BuilderDetail = ({ onOpenModal }) => {
  const { id } = useParams();
  
  const builder = buildersData.find(d => d.id === id);

  if (!builder) {
    return <div className="container section-padding">Builder not found</div>;
  }

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      
      {/* Developer Hero */}
      <section style={{ height: '70vh', position: 'relative' }}>
        <img 
          src={builder.img} 
          alt={builder.name}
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
              <div>
                <Link to="/builders" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', opacity: 0.8 }} className="text-caption">
                  ← Back to Directory
                </Link>
                <h1 className="text-hero" style={{ color: 'white', marginBottom: '1rem' }}>{builder.name}</h1>
                <p className="text-lede max-w-65ch" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  {builder.description}
                </p>
              </div>
              <button 
                onClick={() => onOpenModal && onOpenModal(`${builder.name} Direct Inquiry`)}
                className="btn-primary" 
                style={{ padding: '1rem 2rem', background: 'white', color: 'black' }}
              >
                Inquire About {builder.name} →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Projects */}
      <section className="section-padding">
        <div className="container">
          <div className="reveal-up" style={{ marginBottom: '4rem' }}>
            <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>Portfolio</span>
            <h2 className="text-display">Signature Projects.</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '3rem' }}>
            {builder.projects && builder.projects.length > 0 ? (
              builder.projects.map((project, i) => (
                <Link to={`/builders/${builder.id}/projects/${project.id}`} key={project.id} className="reveal-up" style={{ transitionDelay: `${i * 100}ms`, textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ height: '300px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                    <img 
                      src={project.img} 
                      alt={project.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition-fluid)' }}
                      onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                      onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 className="text-title" style={{ marginBottom: '0.25rem' }}>{project.name}</h3>
                      <p className="text-caption">{project.location}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p className="text-eyebrow" style={{ color: 'var(--text-secondary)' }}>Starting from</p>
                      <p className="text-title" style={{ fontSize: '1.25rem' }}>{project.price}</p>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-body">Projects coming soon for this brand.</p>
            )}
          </div>
        </div>
      </section>

    </main>
  );
};

export default BuilderDetail;
