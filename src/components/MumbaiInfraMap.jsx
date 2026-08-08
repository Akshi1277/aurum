import React, { useState, useEffect } from 'react';

export const MumbaiInfraMap = () => {
  const [selectedInfra, setSelectedInfra] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const infraProjects = [
    {
      title: 'Bandra-Worli Sea Link & Coastal Road Corridor',
      subtitle: 'Connecting South Mumbai to Bandra in 10 Minutes',
      impact: '+22% Capital Appreciation in Worli & Bandra West',
      status: 'Fully Operational / Extension Phased',
      img: '/images/mumbai_skyline.png',
      desc: 'The ₹13,000 Cr Mumbai Coastal Road connects Marine Drive directly to the Bandra-Worli Sea Link, seamlessly uniting South Mumbai with the Western Suburbs.'
    },
    {
      title: 'Aqua Line 3 Underground Metro (Colaba - BKC - SEEPZ)',
      subtitle: 'Mumbai\'s First 33.5 km Fully Underground Metro Line',
      impact: '+18% Rental Demand Surge in BKC & Cuffe Parade',
      status: 'Phase 1 Operational / Phase 2 Near Completion',
      img: '/images/delhi_ncr_building.png',
      desc: 'Direct underground high-speed connectivity linking Mumbai\'s premier financial hub (BKC) to South Mumbai and Chhatrapati Shivaji Maharaj International Airport.'
    },
    {
      title: 'Atal Setu (MTHL) & Navi Mumbai Airport Corridor',
      subtitle: 'India\'s Longest Sea Bridge (21.8 km)',
      impact: '+25% Land Value Growth in Central Suburbs & Panvel',
      status: 'Open for Traffic',
      img: '/images/bengaluru_cbd.png',
      desc: 'Redefining MMR connectivity by linking South Mumbai to Navi Mumbai in under 20 minutes, unlocking massive commercial hubs.'
    }
  ];

  const active = infraProjects[selectedInfra];

  return (
    <div style={{
      background: 'white',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid rgba(0,0,0,0.08)',
      padding: isMobile ? '2rem 1.5rem' : '4rem 3rem',
      boxShadow: '0 20px 40px rgba(0,0,0,0.04)'
    }}>
      <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '3.5rem' }}>
        <span className="text-eyebrow" style={{ display: 'block', marginBottom: '1rem', color: 'var(--accent-terracotta)' }}>Infra-Led Capital Growth</span>
        <h2 className="text-display" style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', color: 'var(--text-primary)' }}>
          Mumbai Infrastructure Catalyst Index.
        </h2>
        <p className="text-body max-w-65ch" style={{ margin: '1rem auto 0 auto', color: 'var(--text-secondary)' }}>
          Over ₹60,000 Cr of mega-infrastructure projects are transforming Mumbai real estate values. Here are the 3 major game-changing corridors.
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '1rem', overflowX: 'auto', whiteSpace: 'nowrap', WebkitOverflowScrolling: 'touch' }}>
        {infraProjects.map((proj, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedInfra(idx)}
            style={{
              flex: 1,
              padding: '1rem 1.25rem',
              background: selectedInfra === idx ? 'var(--text-primary)' : 'var(--bg-secondary)',
              color: selectedInfra === idx ? 'white' : 'var(--text-primary)',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
              textAlign: 'left'
            }}
          >
            <span style={{ fontSize: '0.75rem', opacity: 0.7, display: 'block', marginBottom: '0.25rem' }}>Corridor 0{idx + 1}</span>
            {proj.title.split(' ')[0]} {proj.title.split(' ')[1]}
          </button>
        ))}
      </div>

      {/* Main Feature Display */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
        <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', height: '380px', position: 'relative' }}>
          <img src={active.img} alt={active.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', background: '#2A9D8F', color: 'white', padding: '0.5rem 1rem', borderRadius: '2rem', fontSize: '0.8rem', fontWeight: 700 }}>
            {active.impact}
          </div>
        </div>

        <div>
          <span style={{ color: 'var(--accent-terracotta)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {active.status}
          </span>
          <h3 className="text-title" style={{ fontSize: '2rem', margin: '0.75rem 0', lineHeight: 1.2 }}>
            {active.title}
          </h3>
          <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem' }}>
            {active.subtitle}
          </p>
          <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2rem' }}>
            {active.desc}
          </p>
          
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid var(--accent-terracotta)' }}>
            <p style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-primary)' }}>Key Beneficiary Neighborhoods:</p>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              Worli Sea Face, Bandra West (Pali Hill), BKC, Lower Parel, and Cuffe Parade.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
