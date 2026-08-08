import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { buildersData } from '../data';

const Portfolio = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCity = searchParams.get('city') || 'all';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedBuilder, setSelectedBuilder] = useState('all');

  // Collect all projects across all builders
  const allProjects = useMemo(() => {
    const list = [];
    buildersData.forEach(builder => {
      if (builder.projects) {
        builder.projects.forEach(project => {
          list.push({
            ...project,
            builderId: builder.id,
            builderName: builder.name,
            builderLogo: builder.logo
          });
        });
      }
    });
    return list;
  }, []);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return allProjects.filter(item => {
      const matchesSearch = 
        !searchTerm || 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.builderName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCity = 
        selectedCity === 'all' || 
        item.location.toLowerCase().includes(selectedCity.toLowerCase());

      const matchesBuilder = 
        selectedBuilder === 'all' || 
        item.builderId === selectedBuilder;

      return matchesSearch && matchesCity && matchesBuilder;
    });
  }, [allProjects, searchTerm, selectedCity, selectedBuilder]);

  // Ensure items are revealed on state filter updates
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-up');
    elements.forEach(el => el.classList.add('is-visible'));
  }, [filteredProjects]);

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      
      {/* Header */}
      <section className="section-padding" style={{ paddingBottom: '2rem', background: 'var(--bg-primary)', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <div className="container reveal-up">
          <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: 600, fontSize: '0.9rem' }}>
            ← Back to Home
          </Link>
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1.5rem', color: 'var(--accent-terracotta)' }}>Trophy Allocations</span>
          <h1 className="text-hero" style={{ marginBottom: '1.5rem' }}>
            Exclusive Real Estate Portfolio.
          </h1>
          <p className="text-lede max-w-65ch" style={{ marginBottom: '3rem' }}>
            Explore vetted ultra-luxury residences across Mumbai, Delhi NCR, and Bengaluru. Filter by location, developer, or search directly.
          </p>

          {/* Filters Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1rem', background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)' }}>
            <input 
              className="hardened-input"
              type="text"
              placeholder="Search by project name, location (e.g. Gurugram, Worli), or builder..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', background: 'white' }}
            />

            <select 
              className="hardened-input"
              value={selectedCity} 
              onChange={(e) => setSelectedCity(e.target.value)}
              style={{ background: 'white' }}
            >
              <option value="all">All Cities</option>
              <option value="mumbai">Mumbai</option>
              <option value="gurugram">Gurugram / NCR</option>
              <option value="bengaluru">Bengaluru</option>
            </select>

            <select 
              className="hardened-input"
              value={selectedBuilder} 
              onChange={(e) => setSelectedBuilder(e.target.value)}
              style={{ background: 'white' }}
            >
              <option value="all">All Developers ({buildersData.length})</option>
              {buildersData.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding">
        <div className="container">
          <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p className="text-caption" style={{ fontWeight: 600 }}>
              Showing {filteredProjects.length} Allocation{filteredProjects.length !== 1 ? 's' : ''}
            </p>
            {(searchTerm || selectedCity !== 'all' || selectedBuilder !== 'all') && (
              <button 
                onClick={() => { setSearchTerm(''); setSelectedCity('all'); setSelectedBuilder('all'); }}
                style={{ background: 'none', border: 'none', color: 'var(--accent-terracotta)', fontWeight: 600, cursor: 'pointer' }}
              >
                Reset Filters
              </button>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '2.5rem' }}>
            {filteredProjects.map((project, idx) => (
              <Link 
                to={`/builders/${project.builderId}/projects/${project.id}`} 
                key={`${project.builderId}-${project.id}-${idx}`}
                className="doppelrand-shell"
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <div className="doppelrand-core editorial-card">
                  <div className="card-img-wrapper" style={{ height: '260px', position: 'relative' }}>
                    <img src={project.img} alt={project.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.85)', color: 'white', padding: '0.4rem 0.8rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 600 }}>
                      {project.status || 'Verified'}
                    </span>
                  </div>

                  <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <img src={project.builderLogo} alt="" style={{ height: '20px', maxWidth: '80px', objectFit: 'contain' }} onError={(e) => e.target.style.display = 'none'} />
                        <span className="text-caption" style={{ fontWeight: 600, color: 'var(--text-muted)' }}>{project.builderName}</span>
                      </div>
                      <h3 className="text-title" style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>{project.name}</h3>
                      <p className="text-body" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>{project.location}</p>
                      {project.bhk && (
                        <p className="text-caption" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{project.bhk} • {project.sqft}</p>
                      )}
                    </div>

                    <div style={{ marginTop: '1.5rem', borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <span className="text-caption" style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Price From</span>
                        <p className="text-title" style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>{project.price}</p>
                      </div>
                      <span className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', borderRadius: 'var(--radius-sm)' }}>
                        View Project
                        <span className="btn-icon-wrapper" style={{ width: '1.2rem', height: '1.2rem', background: 'rgba(255,255,255,0.2)' }}>
                          <i className="ph ph-arrow-right" style={{ fontSize: '0.7rem' }}></i>
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
};

export default Portfolio;
