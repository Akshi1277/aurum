import { citiesData } from "../data";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Cities() {
  return (
    <div className="site-shell" style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <div className="container">
        <div style={{ marginBottom: '60px' }}>
          <div className="eyebrow">Micro-Markets</div>
          <h1 className="display-serif" style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', margin: '10px 0' }}>Mumbai Corridors</h1>
          <p style={{ color: '#a49a8a', maxWidth: '600px' }}>We start with the city around the address — the commute, the culture, the future infrastructure, and the details that hold value.</p>
        </div>

        <div style={{ display: 'grid', gap: '60px', paddingBottom: '100px' }}>
          {citiesData.map((city, index) => (
            <div key={city.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center', background: 'var(--ink-lift)', border: '1px solid var(--line)', padding: '30px', borderRadius: '4px' }}>
              <div style={{ position: 'relative', height: '400px', overflow: 'hidden', borderRadius: '4px', order: index % 2 === 1 ? 2 : 1 }}>
                <img src={city.img} alt={city.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.8)' }} />
              </div>
              <div style={{ order: index % 2 === 1 ? 1 : 2 }}>
                <div className="eyebrow">{city.tagline}</div>
                <h2 className="display-serif" style={{ color: 'var(--ivory)', fontSize: '3rem', margin: '15px 0' }}>{city.name}</h2>
                <p style={{ color: '#a49a8a', fontSize: '14px', lineHeight: 1.8, marginBottom: '30px' }}>{city.description}</p>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                  <div style={{ borderLeft: '1px solid var(--gold)', paddingLeft: '15px' }}>
                    <div style={{ color: 'var(--gold-soft)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Appreciation</div>
                    <div style={{ color: 'var(--ivory)', fontSize: '24px', fontFamily: '"Cormorant Garamond", serif' }}>{city.appreciation}</div>
                  </div>
                  <div style={{ borderLeft: '1px solid var(--gold)', paddingLeft: '15px' }}>
                    <div style={{ color: 'var(--gold-soft)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Avg. Price</div>
                    <div style={{ color: 'var(--ivory)', fontSize: '24px', fontFamily: '"Cormorant Garamond", serif' }}>{city.avgPrice}</div>
                  </div>
                </div>

                <div style={{ marginBottom: '30px' }}>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginBottom: '10px' }}>Key Developers:</div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {city.topBuilders.map(builder => (
                      <span key={builder} style={{ border: '1px solid var(--line)', padding: '5px 12px', borderRadius: '20px', fontSize: '11px', color: '#a49a8a' }}>{builder}</span>
                    ))}
                  </div>
                </div>

                <Link href={`/portfolio?search=${encodeURIComponent(city.name)}`} className="button-gold">
                  Explore {city.name} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
