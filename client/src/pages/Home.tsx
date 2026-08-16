/*
  Aurum Estates — Midnight Editorial / Mumbai After Dark
  Page composition follows the reference's dark cinematic identity, but uses an
  asymmetric editorial rail, warm ivory typography, gold rules, and quieter
  concierge interactions. Does this choice reinforce or dilute the philosophy?
*/
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, MapPin, Search, X } from "lucide-react";
import { toast } from "sonner";
import { Link, useLocation } from "wouter";
import { buildersData } from "../data";
import { CrownMark } from "../components/Navbar";

const heroImage = "/image.png";


const altamountImage = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=88";
const worliImage = "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=88";
const powaiImage = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=88";

const assets = [
  { label: "Billionaires Row", developer: "LODHA", title: "Lodha Altamount", location: "Altamount Road, South Mumbai", price: "₹40.0 Cr+", image: altamountImage, builderId: "lodha", projectId: "altamount" },
  { label: "Sea Face Collection", developer: "OBEROI REALTY", title: "Three Sixty West", location: "Worli Sea Face, Mumbai", price: "₹55.0 Cr+", image: worliImage, builderId: "oberoi", projectId: "threesixty" },
  { label: "Waterfront Living", developer: "GODREJ", title: "Godrej The Trees", location: "Vikhroli, Mumbai", price: "₹3.5 Cr+", image: powaiImage, builderId: "godrej", projectId: "trees" },
];

const corridors = [
  { id: "01", name: "South Mumbai", description: "Altamount Road, Malabar Hill, Tardeo", developers: "Lodha · Shapoorji · Piramal", image: altamountImage },
  { id: "02", name: "Worli & Bandra", description: "Sea Link Promenade, Pali Hill, Juhu", developers: "Oberoi · K Raheja · Rustomjee", image: worliImage },
  { id: "03", name: "BKC & Powai", description: "Financial hub & waterfront townships", developers: "Adani · Hiranandani · L&T", image: powaiImage },
];

const faqItems = [
  { question: "Can NRIs buy residential and commercial property in Mumbai under FEMA?", answer: "Yes, eligible NRIs and OCIs can purchase residential and commercial property in India under FEMA rules, subject to the applicable documentation and payment routes. Our briefing starts by mapping your residency, mandate, and intended hold period." },
  { question: "Which Mumbai micro-markets yield the highest capital appreciation?", answer: "The answer depends on your horizon and risk profile. We typically compare South Mumbai scarcity, Worli and Bandra connectivity, and BKC–Powai infrastructure-led growth before recommending a shortlist." },
  { question: "How are rental proceeds repatriated back to NRE accounts?", answer: "Rental proceeds generally move through documented banking channels after local taxes and applicable charges. We coordinate the property, tax, and banking conversations so your advisory remains connected end to end." },
  { question: "Do I need to visit Mumbai to register the sale deed or POA?", answer: "Not always. A properly executed and registered power of attorney may support parts of the process, depending on the transaction and your personal circumstances. We will flag the practical steps before you commit." },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (searchTerm.trim()) {
      setLocation(`/portfolio?search=${encodeURIComponent(searchTerm)}`);
    } else {
      setLocation("/portfolio");
    }
  };

  const handleConsultation = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Your private briefing request is noted. Our advisory desk will be in touch shortly.");
    event.currentTarget.reset();
  };

  return (
    <div className="site-shell">
      <main id="top">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow reveal">0% Brokerage. 100% Transparency.</div>
              <h1 className="hero-title display-serif reveal delay-1">Curating <em>Mumbai's</em> skyline.</h1>
              <p className="hero-dek reveal delay-2">Access the city's most consequential addresses through a discreet, context-first advisory for globally minded Indians.</p>
              <form className="hero-search reveal delay-3" onSubmit={handleSearch}>
                <MapPin className="search-icon" size={16} strokeWidth={1.5} />
                <input aria-label="Search Mumbai areas or developments" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search Bandra, Altamount Road, or Lodha..." />
                <button className="button-gold" type="submit">Search <Search size={14} /></button>
              </form>
              <div className="hero-stats reveal delay-3">
                <div className="hero-stat"><strong>14+</strong><span>Years in Mumbai</span></div>
                <div className="hero-stat"><strong>₹60k Cr</strong><span>Infra catalyst value</span></div>
                <div className="hero-stat"><strong>01:1</strong><span>Private client ratio</span></div>
              </div>
            </div>
            <div className="hero-media">
              <img src={heroImage} alt="Mumbai skyline and sea link at night" />
              <div className="hero-caption">Mumbai / 18.58° N · 72.83° E</div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Developer partners">
          <div className="container trust-inner">
            <span className="trust-label">In conversation with</span>
            <span className="trust-rule" />
            <div className="trust-names marquee-container" aria-label="Partner developers">
              <div className="marquee-content">
                {buildersData.map((b) => (
                  <img key={`marquee1-${b.id}`} src={b.logo} alt={b.name} className="marquee-logo" />
                ))}
                {buildersData.map((b) => (
                  <img key={`marquee2-${b.id}`} src={b.logo} alt={b.name} className="marquee-logo" />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-dark" id="allocations">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">A considered shortlist</div>
                <h2 className="display-serif">Trophy assets.<br /><em>Vetted for global Indians.</em></h2>
              </div>
              <p>Private allocations across South Mumbai, Worli, Bandra, and BKC — selected for address, architecture, and long-term relevance.</p>
            </div>
            <div className="asset-grid">
              <Link className="asset-card" href={`/builders/${assets[0].builderId}/projects/${assets[0].projectId}`}>
                <img src={assets[0].image} alt="Lodha Altamount inspired residence" />
                <div className="asset-card-content">
                  <div className="eyebrow">{assets[0].label}</div>
                  <h3 className="display-serif">{assets[0].title}</h3>
                  <p>{assets[0].location}</p>
                  <div className="asset-card-meta"><span>{assets[0].developer}</span><span>{assets[0].price}</span></div>
                </div>
              </Link>
              <div className="asset-list">
                {assets.slice(1).map((asset) => (
                  <Link className="asset-list-card" href={`/builders/${asset.builderId}/projects/${asset.projectId}`} key={asset.title}>
                    <img src={asset.image} alt={`${asset.title} property`} />
                    <div className="asset-list-copy">
                      <div>
                        <div className="eyebrow">{asset.label}</div>
                        <h3 className="display-serif">{asset.title}</h3>
                        <p>{asset.location}</p>
                      </div>
                      <div className="asset-list-price">{asset.price} <ArrowRight size={13} /></div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="access-cta" style={{ marginTop: 60 }}>
              <div>
                <div className="eyebrow" style={{ color: "rgba(9,9,8,.67)" }}>The private list</div>
                <h3>Some of Mumbai's best opportunities never reach the open market.</h3>
              </div>
              <div>
                <p>Share your brief and receive a considered first cut of off-market, pre-launch, and ready-to-move opportunities.</p>
                <a className="button-dark" href="#consultation">Request access <ArrowRight size={14} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-lift" id="corridors">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">The city, in three chapters</div>
                <h2 className="display-serif">Corridors of<br /><em>consequence.</em></h2>
              </div>
              <p>We start with the city around the address — the commute, the culture, the future infrastructure, and the details that hold value.</p>
            </div>
            <div className="corridor-grid">
              {corridors.map((corridor) => (
                <a href="#intelligence" className="corridor-card" key={corridor.id}>
                  <div className="corridor-image"><img src={corridor.image} alt={`${corridor.name} Mumbai corridor`} /></div>
                  <div className="corridor-copy">
                    <div className="eyebrow">Corridor {corridor.id}</div>
                    <h3 className="display-serif">{corridor.name}</h3>
                    <p>{corridor.description}</p>
                    <div className="corridor-meta"><span>{corridor.developers}</span><span className="arrow-mark">↗</span></div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-dark section-line" id="intelligence">
          <div className="container intelligence">
            <div className="intelligence-copy">
              <div className="eyebrow">Market intelligence / 2026</div>
              <h2 className="display-serif">The city is<br /><em>moving west.</em></h2>
              <p>Infrastructure is not only changing travel time. It is redrawing the map of scarcity. Our briefings make the signal legible before the market catches up.</p>
              <div className="stat-card-grid">
                <div className="stat-card"><strong>+22%</strong><span>Worli & Bandra<br />capital appreciation</span></div>
                <div className="stat-card"><strong>10 min</strong><span>New coastal road<br />South to West Mumbai</span></div>
              </div>
            </div>
            <div className="matrix" aria-label="Mumbai micro-market matrix">
              <div className="matrix-row header"><span>Micro-market</span><span>Rate / sq.ft.</span><span>YoY</span><span>NRI yield</span></div>
              <div className="matrix-row"><span>South Mumbai<br /><small>Altamount / Malabar Hill</small></span><strong>₹75k–1.2L</strong><strong>+14.2%</strong><span>3.8–4.5%</span></div>
              <div className="matrix-row"><span>Worli & Bandra<br /><small>Sea face / Pali Hill</small></span><strong>₹55k–90k</strong><strong>+16.8%</strong><span>4.2–5.1%</span></div>
              <div className="matrix-row"><span>BKC & Powai<br /><small>Hub / Lakefront</small></span><strong>₹38k–60k</strong><strong>+15.1%</strong><span>4.0–4.8%</span></div>
              <div className="matrix-row"><span>Thane Waterfront<br /><small>Eastern growth belt</small></span><strong>₹22k–36k</strong><strong>+12.6%</strong><span>3.6–4.3%</span></div>
            </div>
          </div>
        </section>

        <section className="section section-lift" id="consultation">
          <div className="container consultation">
            <div className="consultation-copy">
              <div className="eyebrow">A private conversation</div>
              <h2 className="display-serif">Tell us where Mumbai should meet your next chapter.</h2>
              <p>A 20-minute first conversation is enough to establish your brief, your horizon, and the addresses worth your time. No pressure. Just context.</p>
            </div>
            <form className="form-panel" onSubmit={handleConsultation}>
              <p className="panel-title">Request a private briefing.</p>
              <div className="form-grid">
                <div className="field"><label htmlFor="name">Full name</label><input id="name" name="name" required placeholder="Your name" /></div>
                <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" required placeholder="you@domain.com" /></div>
                <div className="field"><label htmlFor="phone">Phone / WhatsApp</label><input id="phone" name="phone" required placeholder="+91 ..." /></div>
                <div className="field"><label htmlFor="residency">Residency</label><select id="residency" name="residency" defaultValue=""><option value="" disabled>Select one</option><option>United States</option><option>United Kingdom</option><option>UAE / Dubai</option><option>Singapore</option><option>Canada</option><option>India</option></select></div>
                <div className="field full"><label htmlFor="message">Your brief</label><textarea id="message" name="message" placeholder="A neighbourhood, a view, an investment horizon..." /></div>
              </div>
              <button className="button-gold form-submit" type="submit">Reserve private consultation <ArrowRight size={14} /></button>
              <p className="form-note">We keep your details private and use them only to prepare your advisory conversation.</p>
            </form>
          </div>
        </section>

        <section className="section section-dark section-line" id="faq">
          <div className="container faq-grid">
            <div className="faq-intro">
              <div className="eyebrow">The practical brief</div>
              <h2 className="display-serif">Clarity before commitment.</h2>
              <p>Real estate decisions feel lighter when the process, paperwork, and context are clear. Here are the questions we hear most often from our NRI clients.</p>
            </div>
            <div className="faq-list">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div className="faq-item" key={item.question}>
                    <button className="faq-question" type="button" onClick={() => setOpenFaq(isOpen ? -1 : index)} aria-expanded={isOpen}>
                      <span>{item.question}</span><span className="faq-icon">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <div className="faq-answer">{item.answer}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="wordmark" href="#top"><CrownMark /><span>Aurum Estates.</span></a>
              <p>Mumbai's private property advisory for globally minded Indians. Considered addresses, clear context, quiet discretion.</p>
            </div>
            <div className="footer-col"><h4>Explore</h4><a href="#allocations">Top developers</a><a href="#allocations">Trophy portfolio</a><a href="#corridors">City corridors</a></div>
            <div className="footer-col"><h4>Briefings</h4><a href="#intelligence">Market intelligence</a><a href="#faq">NRI FAQ</a><a href="#consultation">Private consultation</a></div>
            <div className="footer-col"><h4>Contact</h4><a href="mailto:hello@aurumestates.in">hello@aurumestates.in</a><a href="tel:+919876543210">+91 98765 43210</a><span>South Mumbai · India</span></div>
          </div>
          <div className="footer-bottom"><span>© 2026 Aurum Estates. All rights reserved.</span><span>Private advisory · By appointment</span></div>
        </div>
      </footer>
    </div>
  );
}
