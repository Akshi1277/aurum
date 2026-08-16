import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { buildersData } from "../data";
import { Search } from "lucide-react";

export default function Portfolio() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialQuery = searchParams.get('search')?.toLowerCase() || '';
  
  const [activeQuery, setActiveQuery] = useState(initialQuery);
  const [searchTerm, setSearchTerm] = useState(initialQuery);

  // Sync activeQuery if URL changes externally
  useEffect(() => {
    setActiveQuery(searchParams.get('search')?.toLowerCase() || '');
    setSearchTerm(searchParams.get('search')?.toLowerCase() || '');
  }, [window.location.search]);

  // Flatten all projects from all builders
  const allProjects = buildersData.flatMap(b => 
    b.projects.map(p => ({ ...p, builderName: b.name, builderId: b.id }))
  );

  const filteredProjects = allProjects.filter(p => {
    if (!activeQuery) return true;
    
    // Split the activeQuery into smaller terms (e.g., "worli & bandra west" -> ["worli", "bandra", "west"])
    const terms = activeQuery.split(/[\s&,]+/).filter(t => t.length > 2);
    
    // If no substantial terms, fallback to basic includes
    if (terms.length === 0) {
      return p.name.toLowerCase().includes(activeQuery) || 
             p.builderName.toLowerCase().includes(activeQuery) ||
             p.location.toLowerCase().includes(activeQuery);
    }
    
    // Match if ANY of the terms are found in the project's data
    return terms.some(term => 
      p.name.toLowerCase().includes(term) || 
      p.builderName.toLowerCase().includes(term) ||
      p.location.toLowerCase().includes(term)
    );
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveQuery(searchTerm.toLowerCase());
    
    // Update the URL without full reload
    if (searchTerm.trim()) {
      window.history.pushState(null, '', `/portfolio?search=${encodeURIComponent(searchTerm)}`);
    } else {
      window.history.pushState(null, '', `/portfolio`);
    }
  };

  return (
    <div className="site-shell" style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div className="eyebrow">Curated Collection</div>
            <h1 className="display-serif" style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', margin: '10px 0' }}>Trophy Portfolio</h1>
            <p style={{ color: '#a49a8a', maxWidth: '400px' }}>Explore Mumbai's finest real estate portfolio, featuring exclusive access to the most coveted addresses.</p>
          </div>
          
          <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '5px 5px 5px 15px', borderRadius: '30px', border: '1px solid var(--line)', minWidth: '300px' }}>
            <Search size={16} color="var(--gold)" />
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search properties or builders..." 
              style={{ background: 'transparent', border: 'none', color: 'var(--ivory)', outline: 'none', padding: '10px', width: '100%', fontSize: '12px' }}
            />
            <button type="submit" className="button-gold" style={{ padding: '8px 16px', fontSize: '9px' }}>Search</button>
          </form>
        </div>

        {activeQuery && (
          <p style={{ color: 'var(--gold-soft)', marginBottom: '30px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Showing {filteredProjects.length} results for: <strong>{activeQuery}</strong>
          </p>
        )}
        
        {filteredProjects.length > 0 ? (
          <div className="asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px', paddingBottom: '80px' }}>
            {filteredProjects.map(project => (
              <Link key={project.id} href={`/builders/${project.builderId}/projects/${project.id}`} className="asset-card" style={{ minHeight: '420px' }}>
                <img src={project.img} alt={project.name} />
                <div className="asset-card-content">
                  <div className="eyebrow">{project.builderName}</div>
                  <h3 className="display-serif" style={{ fontSize: '2rem' }}>{project.name}</h3>
                  <p>{project.location}</p>
                  <div className="asset-card-meta"><span>{project.bhk}</span><span>{project.price}</span></div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div style={{ padding: '100px 0', textAlign: 'center', borderTop: '1px solid var(--line)' }}>
            <h2 className="display-serif" style={{ fontSize: '2rem', color: 'var(--ivory)' }}>No properties found</h2>
            <p style={{ color: '#a49a8a' }}>We couldn't find any properties matching "{activeQuery}". Try adjusting your search.</p>
            <button onClick={() => { setSearchTerm(''); setActiveQuery(''); window.history.pushState(null, '', '/portfolio'); }} className="button-gold" style={{ marginTop: '20px' }}>View All Properties</button>
          </div>
        )}
      </div>
    </div>
  );
}
