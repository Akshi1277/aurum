import { Link } from "wouter";
import { buildersData } from "../data";
import { ArrowRight } from "lucide-react";

export default function Builders() {
  return (
    <div className="site-shell" style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <div className="container">
        <div style={{ marginBottom: '60px' }}>
          <div className="eyebrow">Developer Partners</div>
          <h1 className="display-serif" style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', margin: '10px 0' }}>The Builders</h1>
          <p style={{ color: '#a49a8a', maxWidth: '500px' }}>Our curated shortlist of Mumbai's most consequential real estate developers, vetted for global standards and long-term relevance.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px', paddingBottom: '80px' }}>
          {buildersData.map((builder) => (
            <Link key={builder.id} href={`/builders/${builder.id}`} style={{ display: 'block', background: 'var(--ink-lift)', border: '1px solid var(--line)', borderRadius: '4px', overflow: 'hidden', transition: 'transform 0.3s ease, border-color 0.3s ease' }} className="builder-card">
              <div style={{ height: '180px', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--line)', padding: '20px' }}>
                <img src={builder.logo} alt={builder.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: 'brightness(1.5)', opacity: 0.8 }} />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 className="display-serif" style={{ color: 'var(--ivory)', fontSize: '24px', margin: '0 0 8px' }}>{builder.name}</h3>
                <p style={{ color: 'var(--gold-soft)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '15px' }}>{builder.location}</p>
                <p style={{ color: '#8f877b', fontSize: '12px', lineHeight: 1.6, marginBottom: '20px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{builder.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--line)', paddingTop: '15px' }}>
                  <span style={{ color: '#a49a8a', fontSize: '12px' }}>{builder.projects.length} Trophy Assets</span>
                  <ArrowRight size={14} color="var(--gold)" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
