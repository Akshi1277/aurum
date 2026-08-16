import { Link, useRoute } from "wouter";
import { buildersData } from "../data";
import { ArrowRight, ChevronLeft } from "lucide-react";

export default function BuilderDetail() {
  const [, params] = useRoute("/builders/:id");
  const builderId = params?.id;
  const builder = buildersData.find(b => b.id === builderId);

  if (!builder) {
    return (
      <div className="site-shell" style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h1 className="display-serif">Developer not found</h1>
        <Link href="/builders" className="button-gold" style={{ marginTop: '20px' }}>Back to Developers</Link>
      </div>
    );
  }

  return (
    <div className="site-shell">
      <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
        <Link href="/builders" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--gold)', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '40px' }}>
          <ChevronLeft size={16} /> Back to Developers
        </Link>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '60px', alignItems: 'start', marginBottom: '80px' }}>
          <div style={{ background: '#11110f', padding: '40px', borderRadius: 'var(--radius)', border: '1px solid var(--line)', textAlign: 'center' }}>
            <img src={builder.logo} alt={builder.name} style={{ maxWidth: '200px', maxHeight: '100px', objectFit: 'contain', margin: '0 auto 20px', filter: 'brightness(1.5)' }} />
            <h1 className="display-serif" style={{ fontSize: '2.5rem', margin: '0 0 10px', color: 'var(--ivory)' }}>{builder.name}</h1>
            <p style={{ color: 'var(--gold-soft)', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{builder.location}</p>
          </div>
          <div>
            <div className="eyebrow">Developer Profile</div>
            <h2 className="display-serif" style={{ fontSize: '3rem', margin: '20px 0', color: 'var(--ivory)' }}>Defining the Skyline.</h2>
            <p style={{ fontSize: '18px', color: '#a49a8a', lineHeight: 1.8, maxWidth: '600px' }}>{builder.description}</p>
          </div>
        </div>

        <div className="eyebrow" style={{ marginBottom: '30px' }}>Trophy Portfolio</div>
        {builder.projects.length > 0 ? (
          <div className="asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
            {builder.projects.map((project) => (
              <Link key={project.id} href={`/builders/${builder.id}/projects/${project.id}`} className="asset-card" style={{ minHeight: '400px' }}>
                <img src={project.img} alt={project.name} />
                <div className="asset-card-content">
                  <div className="eyebrow">{project.status}</div>
                  <h3 className="display-serif">{project.name}</h3>
                  <p>{project.location}</p>
                  <div className="asset-card-meta"><span>{project.bhk}</span><span>{project.price}</span></div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p style={{ color: '#a49a8a' }}>Exclusive off-market allocations available upon request.</p>
        )}
      </div>
    </div>
  );
}
