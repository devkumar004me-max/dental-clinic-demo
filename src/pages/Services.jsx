import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'

const services = [
    {
        id: 'cosmetic', tag: 'Cosmetic Dentistry', title: 'Transform Your', em: 'Smile',
        desc: 'Our cosmetic dentistry services combine artistry and advanced dental technology to create smiles that look completely natural and feel incredible.',
        img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
        icon: '💎', stats: [{ num: '500+', lbl: 'Smile Makeovers' }, { num: '8x', lbl: 'Whiter Results' }],
        badge: 'Most Requested ✦',
        treatments: [
            { name: 'Porcelain Veneers', desc: 'Ultra-thin ceramic shells bonded to the front of teeth for a flawless, natural-looking smile.' },
            { name: 'Professional Whitening', desc: 'In-office laser whitening that delivers up to 8 shades brighter in a single 90-minute session.' },
            { name: 'Smile Makeover', desc: 'A comprehensive treatment plan combining multiple procedures for a complete smile transformation.' },
            { name: 'Dental Bonding', desc: 'Tooth-colored resin applied and sculpted to repair chips, cracks, or gaps in minutes.' },
        ],
        alt: false,
    },
    {
        id: 'ortho', tag: 'Orthodontics', title: 'Perfectly', em: 'Aligned',
        desc: 'Whether you prefer the discreet look of clear aligners or the reliability of traditional braces, our orthodontic team crafts a plan that fits your lifestyle.',
        img: 'https://images.unsplash.com/photo-1593022356769-11f09c79a24e?auto=format&fit=crop&q=80&w=800',
        icon: '🦷', stats: [{ num: '12–18', lbl: 'Months Avg.' }, { num: '💎', lbl: 'Diamond Provider' }],
        treatments: [
            { name: 'Invisalign Clear Aligners', desc: 'Nearly invisible, removable aligners custom-made for your teeth. Diamond Provider status.' },
            { name: 'Traditional Braces', desc: 'Time-tested metal or ceramic braces for complex alignment cases with precise control.' },
            { name: 'Retainers', desc: 'Custom-fitted retainers to maintain your perfect smile after treatment is complete.' },
            { name: 'Bite Correction', desc: 'Specialized treatment for overbites, underbites, and crossbites for better function and aesthetics.' },
        ],
        alt: true,
    },
    {
        id: 'surgery', tag: 'Oral Surgery', title: 'Precision', em: 'Surgery',
        desc: 'Our board-certified oral surgeons use state-of-the-art 3D imaging and minimally invasive techniques to ensure the safest, most comfortable surgical experience.',
        img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800',
        icon: '⚕️', stats: [{ num: '98%', lbl: 'Success Rate' }, { num: '5yr', lbl: 'Warranty' }],
        treatments: [
            { name: 'Dental Implants', desc: 'Permanent titanium implants with porcelain crowns — the gold standard for tooth replacement.' },
            { name: 'Wisdom Tooth Removal', desc: 'Safe, comfortable extraction of wisdom teeth using sedation dentistry.' },
            { name: 'Bone Grafting', desc: 'Rebuilding bone structure to support implants or restore facial volume after tooth loss.' },
            { name: 'Gum Surgery', desc: 'Periodontal procedures to treat gum disease and restore healthy gum tissue.' },
        ],
        alt: false,
    },
    {
        id: 'general', tag: 'General Dentistry', title: 'Preventive', em: 'Care',
        desc: 'Prevention is the foundation of great dental health. Our general dentistry services keep your teeth and gums healthy, catching problems early.',
        img: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
        icon: '🩺', stats: [{ num: '2x', lbl: 'Per Year' }, { num: '100%', lbl: 'Preventive' }],
        treatments: [
            { name: 'Routine Cleanings', desc: 'Professional scaling and polishing every 6 months to prevent decay and gum disease.' },
            { name: 'Digital X-Rays', desc: 'Low-radiation digital imaging for precise diagnosis with instant results.' },
            { name: 'Tooth-Colored Fillings', desc: 'Composite resin fillings that match your natural tooth color — no more silver amalgam.' },
            { name: 'Night Guards', desc: 'Custom-fitted guards to protect against teeth grinding (bruxism) while you sleep.' },
        ],
        alt: true,
    },
]

export default function Services() {
    const pageRef = useReveal()

    return (
        <div ref={pageRef}>
            <div className="page-hero">
                <span className="section-tag">What We Offer</span>
                <h1 className="section-title">Comprehensive <em>Dental Care</em></h1>
                <p>From routine cleanings to complete smile transformations — all under one roof in Bangalore.</p>
            </div>

            {services.map(s => (
                <section key={s.id} id={s.id} className={`service-detail ${s.alt ? 'alt-bg' : ''}`}>
                    <div className="section-container">
                        <div className={`service-detail-grid ${s.alt ? 'reverse' : ''}`}>
                            {!s.alt && (
                                <div className="service-detail-visual reveal">
                                    <div className="service-visual-card">
                                        <img src={s.img} alt={s.tag} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, opacity: 0.25 }} />
                                        <div className="svc-icon-large" style={{ position: 'relative', zIndex: 2 }}>{s.icon}</div>
                                        <div className="svc-stat-row" style={{ position: 'relative', zIndex: 2 }}>
                                            {s.stats.map(st => (
                                                <div className="svc-stat" key={st.lbl}><span className="svc-stat-num">{st.num}</span><span className="svc-stat-lbl">{st.lbl}</span></div>
                                            ))}
                                        </div>
                                    </div>
                                    {s.badge && <div className="service-badge-float">{s.badge}</div>}
                                </div>
                            )}

                            <div className="service-detail-info">
                                <span className="section-tag">{s.tag}</span>
                                <h2 className="section-title">{s.title} <em>{s.em}</em></h2>
                                <p className="service-detail-desc">{s.desc}</p>
                                <div className="service-treatments">
                                    {s.treatments.map((t, i) => (
                                        <div className="treatment-item reveal" key={t.name} data-delay={i * 100}>
                                            <div className="treatment-icon">◈</div>
                                            <div><h4>{t.name}</h4><p>{t.desc}</p></div>
                                        </div>
                                    ))}
                                </div>
                                <Link to="/contact" className="btn-primary">Book a Consultation</Link>
                            </div>

                            {s.alt && (
                                <div className="service-detail-visual reveal">
                                    <div className="service-visual-card">
                                        <img src={s.img} alt={s.tag} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, opacity: 0.25 }} />
                                        <div className="svc-icon-large" style={{ position: 'relative', zIndex: 2 }}>{s.icon}</div>
                                        <div className="svc-stat-row" style={{ position: 'relative', zIndex: 2 }}>
                                            {s.stats.map(st => (
                                                <div className="svc-stat" key={st.lbl}><span className="svc-stat-num">{st.num}</span><span className="svc-stat-lbl">{st.lbl}</span></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            ))}

            <section className="cta-banner">
                <div className="cta-inner">
                    <h2>Ready to Transform Your Smile?</h2>
                    <p>Book a free consultation with our specialists today.</p>
                    <Link to="/contact" className="btn-primary" style={{ background: 'white', color: 'var(--teal-dark)' }}>Book Now</Link>
                </div>
            </section>
        </div>
    )
}
