import { Link, useRoute } from "wouter";
import { buildersData } from "../data";
import { ArrowRight, ChevronLeft, Play } from "lucide-react";
import { useState } from "react";

export default function ProjectDetail() {
  const [, params] = useRoute("/builders/:id/projects/:projectId");
  const builderId = params?.id;
  const projectId = params?.projectId;
  
  const builder = buildersData.find(b => b.id === builderId);
  const project = builder?.projects.find(p => p.id === projectId);
  
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  if (!builder || !project) {
    return (
      <div className="site-shell" style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h1 className="display-serif">Property not found</h1>
        <Link href="/portfolio" className="button-gold" style={{ marginTop: '20px' }}>Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className="site-shell">
      {/* Hero Section */}
      <section style={{ position: 'relative', height: '85vh', minHeight: '600px', width: '100%', overflow: 'hidden' }}>
        {project.video ? (
          <>
            <video 
              src={project.video} 
              autoPlay 
              muted 
              loop 
              playsInline 
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }}
            />
          </>
        ) : (
          <img 
            src={project.img} 
            alt={project.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }} 
          />
        )}
        
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(9,9,8,1) 0%, transparent 60%)' }} />
        
        <div className="container" style={{ position: 'absolute', bottom: '60px', left: 0, right: 0, zIndex: 10 }}>
          <Link href={`/builders/${builder.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--gold)', fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '20px' }}>
            <ChevronLeft size={14} /> {builder.name} Portfolio
          </Link>
          <div className="eyebrow" style={{ display: 'flex', color: 'var(--ivory)' }}>{project.status}</div>
          <h1 className="display-serif" style={{ fontSize: 'clamp(48px, 6vw, 84px)', color: 'var(--ivory)', margin: '10px 0', lineHeight: 1 }}>{project.name}</h1>
          <p style={{ fontSize: '18px', color: '#bcb2a4', margin: '0 0 30px' }}>{project.location}</p>
          
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid var(--line)', padding: '15px 30px', borderRadius: '4px' }}>
              <div style={{ color: 'var(--gold-soft)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '5px' }}>Starting Price</div>
              <div style={{ color: 'var(--ivory)', fontSize: '24px', fontFamily: '"Cormorant Garamond", serif' }}>{project.price}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid var(--line)', padding: '15px 30px', borderRadius: '4px' }}>
              <div style={{ color: 'var(--gold-soft)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '5px' }}>Typology</div>
              <div style={{ color: 'var(--ivory)', fontSize: '24px', fontFamily: '"Cormorant Garamond", serif' }}>{project.bhk}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid var(--line)', padding: '15px 30px', borderRadius: '4px' }}>
              <div style={{ color: 'var(--gold-soft)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '5px' }}>Carpet Area</div>
              <div style={{ color: 'var(--ivory)', fontSize: '24px', fontFamily: '"Cormorant Garamond", serif' }}>{project.sqft}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="section section-dark">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
            <div>
              <div className="eyebrow">The Vision</div>
              <h2 className="display-serif" style={{ fontSize: '3.5rem', color: 'var(--ivory)', margin: '20px 0' }}>An architectural masterpiece.</h2>
              <p style={{ fontSize: '16px', color: '#a49a8a', lineHeight: 1.8, marginBottom: '40px' }}>
                {project.description}
                <br /><br />
                Crafted by {builder.name}, {project.name} represents the pinnacle of luxury real estate in Mumbai. Designed for those who appreciate fine architecture, panoramic views, and unmatched amenities.
              </p>
              
              <a href="#consultation" className="button-gold">Request Private Viewing <ArrowRight size={14} /></a>
            </div>
            
            <div style={{ display: 'grid', gap: '20px' }}>
              <img src={project.img} alt="Detail view 1" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--line)' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ height: '200px', background: '#111', border: '1px solid var(--line)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={builder.logo} alt={builder.name} style={{ maxWidth: '60%', maxHeight: '60%', filter: 'brightness(1.5)', opacity: 0.8 }} />
                </div>
                <div style={{ height: '200px', background: 'var(--ink-lift)', border: '1px solid var(--line)', borderRadius: '4px', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h3 className="display-serif" style={{ color: 'var(--gold)', fontSize: '24px', margin: '0 0 10px' }}>Global Standard</h3>
                  <p style={{ color: '#8f877b', fontSize: '12px', margin: 0 }}>Built to international specifications with world-class property management.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
