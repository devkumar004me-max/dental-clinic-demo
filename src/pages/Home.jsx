import { Link } from 'react-router-dom'
import heroBg from '../assets/hero-bg.jpeg'
import useReveal from '../hooks/useReveal'

const services = [
    { id: 'cosmetic', icon: '💎', title: 'Cosmetic Dentistry', desc: 'Veneers, whitening, and smile makeovers for a confident new look.', img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400' },
    { id: 'ortho', icon: '🦷', title: 'Orthodontics', desc: 'Clear aligners and traditional braces for perfectly aligned teeth.', img: 'https://images.unsplash.com/photo-1593022356769-11f09c79a24e?auto=format&fit=crop&q=80&w=400' },
    { id: 'surgery', icon: '⚕️', title: 'Oral Surgery', desc: 'Advanced implants and surgery performed with surgical precision.', img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400' },
    { id: 'general', icon: '🩺', title: 'General Dentistry', desc: 'Preventive care and checkups to keep your natural smile healthy.', img: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400' },
]

const reviews = [
    { quote: '"Dr. Mitchell transformed my smile completely. I\'ve never felt more confident."', author: '— Priya S., Verified Patient' },
    { quote: '"The Invisalign process was smooth and painless. Incredible results!"', author: '— Rahul K., Verified Patient' },
    { quote: '"Dr. Chen\'s implant surgery was flawless. The clinic uses the latest tech."', author: '— Ananya P., Verified Patient' },
]

export default function Home() {
    const pageRef = useReveal()

    return (
        <div ref={pageRef}>
            {/* ── HERO ── */}
            <section style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
                {/* Full-bleed hero background image */}
                <img
                    src={heroBg}
                    alt="PearlSmile Dental Clinic"
                    style={{
                        position: 'absolute', inset: 0,
                        width: '100%', height: '100%',
                        objectFit: 'cover', objectPosition: 'center',
                        zIndex: 0,
                    }}
                />
                {/* Gradient overlay so text stays readable */}
                <div style={{
                    position: 'absolute', inset: 0, zIndex: 1,
                    background: 'linear-gradient(135deg, rgba(248,250,250,0.93) 0%, rgba(248,250,250,0.82) 45%, rgba(178,216,216,0.25) 100%)',
                }} />

                {/* Ambient orbs */}
                <div className="hero-orb orb-1" style={{ zIndex: 2 }} />
                <div className="hero-orb orb-2" style={{ zIndex: 2 }} />
                <div className="hero-orb orb-3" style={{ zIndex: 2 }} />

                {/* Hero content grid */}
                <div className="hero" style={{ position: 'relative', zIndex: 3, margin: '0 auto' }}>
                    <div className="hero-content reveal">
                        <div className="hero-badge">
                            <span className="badge-dot" />
                            Best Dental Care in Bangalore
                        </div>
                        <h1 className="hero-title">Experience the Art of <em>Excellence</em></h1>
                        <p className="hero-subtitle">
                            Modern dentistry with a human touch. We combine cutting-edge technology
                            with a commitment to patient comfort and stunning results in the heart of Bengaluru.
                        </p>
                        <div className="hero-actions">
                            <Link to="/contact" className="btn-primary">Book Appointment</Link>
                            <Link to="/services" className="btn-ghost">
                                <span className="play-icon">▶</span> Our Services
                            </Link>
                        </div>
                        <div className="hero-stats">
                            <div className="stat"><span className="stat-num">15k+</span><span className="stat-label">Happy Patients</span></div>
                            <div className="stat-divider" />
                            <div className="stat"><span className="stat-num">20+</span><span className="stat-label">Awards Won</span></div>
                            <div className="stat-divider" />
                            <div className="stat"><span className="stat-num">98%</span><span className="stat-label">Success Rate</span></div>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="tooth-model">
                            <div className="tooth-glow" />
                            <img
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600"
                                alt="Perfect Smile"
                                className="hero-img-circle"
                            />
                            <div className="floating-badge badge-implant">
                                <span className="fb-icon">🦷</span>
                                <div><span className="fb-title">Implants</span><span className="fb-sub">Precision Tech</span></div>
                            </div>
                            <div className="floating-badge badge-whitening">
                                <span className="fb-icon">✨</span>
                                <div><span className="fb-title">Whitening</span><span className="fb-sub">8 Shades Brighter</span></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="scroll-indicator" style={{ zIndex: 3 }}>
                    <span>Scroll to explore</span>
                    <div className="scroll-line" />
                </div>
            </section>

            {/* ── SERVICES OVERVIEW ── */}
            <section className="services-overview">
                <div className="section-container">
                    <div className="section-header reveal">
                        <span className="section-tag">Our Expertise</span>
                        <h2 className="section-title">Specialized <em>Care</em></h2>
                        <p className="section-subtitle">From routine checkups to complex reconstructions, we offer a full spectrum of dental services under one roof.</p>
                    </div>
                    <div className="overview-grid">
                        {services.map((s, i) => (
                            <Link to={`/services#${s.id}`} className="overview-card reveal" key={s.id} data-delay={i * 100}>
                                <img src={s.img} alt={s.title} style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 'var(--radius-sm)', marginBottom: '1rem' }} />
                                <div className="ov-icon">{s.icon}</div>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                                <span className="ov-arrow">→</span>
                            </Link>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                        <Link to="/services" className="btn-primary">View All Services</Link>
                    </div>
                </div>
            </section>

            {/* ── SOCIAL PROOF ── */}
            <section className="proof-strip">
                <div className="section-container">
                    <div className="proof-strip-grid">
                        {reviews.map((r, i) => (
                            <>
                                <div className="proof-item reveal" key={r.author} data-delay={i * 150}>
                                    <div className="proof-stars">★★★★★</div>
                                    <p className="proof-quote">{r.quote}</p>
                                    <span className="proof-author">{r.author}</span>
                                </div>
                                {i < reviews.length - 1 && <div className="proof-divider" key={`div-${i}`} />}
                            </>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="cta-banner">
                <div className="cta-inner">
                    <h2>Ready for Your Best Smile?</h2>
                    <p>Join 15,000+ patients who trust PearlSmile for their dental care in Bangalore.</p>
                    <Link to="/contact" className="btn-primary" style={{ background: 'white', color: 'var(--teal-dark)' }}>
                        Book a Free Consultation
                    </Link>
                </div>
            </section>
        </div>
    )
}
