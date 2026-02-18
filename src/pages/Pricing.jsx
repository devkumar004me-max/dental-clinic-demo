import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'

const plans = [
    {
        name: 'Essential', price: '4,999', period: '/visit',
        desc: 'Perfect for routine care and prevention',
        features: ['Full Dental Exam', 'Professional Cleaning', 'Digital X-Rays', 'Oral Cancer Screening'],
        disabled: ['Whitening Treatment', 'Priority Booking', 'Emergency Care'],
        featured: false,
    },
    {
        name: 'Premium', price: '14,999', period: '/month',
        desc: 'Complete care for your entire family',
        features: ['Everything in Essential', 'Teeth Whitening (2x/yr)', 'Emergency Care 24/7', 'Priority Booking', 'Free Retainers', 'Family Coverage (4)', '15% Off All Treatments'],
        disabled: [],
        featured: true,
        badge: 'Best Value',
    },
    {
        name: 'Implant Package', price: '1,49,999', period: '/implant',
        desc: 'Complete implant solution with warranty',
        features: ['3D CT Scan Included', 'Titanium Implant', 'Porcelain Crown', '5-Year Warranty', 'All Follow-up Visits', '0% Financing Available', 'Sedation Included'],
        disabled: [],
        featured: false,
    },
]

const priceList = [
    ['Comprehensive Exam', '₹1,500'],
    ['Professional Cleaning', '₹2,500'],
    ['Tooth-Colored Filling', '₹3,500 – ₹7,000'],
    ['Porcelain Crown', '₹35,000 – ₹55,000'],
    ['Teeth Whitening (In-Office)', '₹12,000'],
    ['Porcelain Veneers', '₹35,000 / tooth'],
    ['Invisalign', '₹1,50,000 – ₹3,50,000'],
    ['Traditional Braces', '₹45,000 – ₹1,20,000'],
    ['Dental Implant (Single)', '₹85,000'],
    ['Wisdom Tooth Extraction', '₹8,000 – ₹15,000'],
    ['Root Canal', '₹6,000 – ₹12,000'],
    ['Night Guard', '₹8,000 – ₹12,000'],
]

export default function Pricing() {
    const pageRef = useReveal()

    return (
        <div ref={pageRef}>
            <div className="page-hero">
                <span className="section-tag">Transparent Pricing</span>
                <h1 className="section-title">Simple, <em>Honest</em> Pricing</h1>
                <p>No hidden fees. No surprises. Just exceptional dental care at fair prices in Bangalore.</p>
            </div>

            <section className="pricing-section">
                <div className="section-container">
                    <div className="pricing-grid">
                        {plans.map((p, i) => (
                            <div className={`pricing-card reveal ${p.featured ? 'featured-plan' : ''}`} key={p.name} data-delay={i * 100}>
                                {p.badge && <div className="plan-badge">{p.badge}</div>}
                                <h3 className="plan-name">{p.name}</h3>
                                <div className="plan-price">
                                    <span className="price-currency">₹</span>{p.price}
                                    <span className="price-period">{p.period}</span>
                                </div>
                                <p className="plan-desc">{p.desc}</p>
                                <ul className="plan-features">
                                    {p.features.map(f => <li key={f}>✓ {f}</li>)}
                                    {p.disabled.map(f => <li key={f} className="disabled">✗ {f}</li>)}
                                </ul>
                                <Link to="/contact" className={p.featured ? 'btn-primary' : 'btn-outline'}>Get Started</Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="price-table-section">
                <div className="section-container">
                    <div className="section-header reveal">
                        <span className="section-tag">À La Carte</span>
                        <h2 className="section-title">Individual <em>Treatment Prices</em></h2>
                        <p className="section-subtitle">All prices are starting prices. Final cost depends on complexity and individual needs.</p>
                    </div>
                    <div className="price-table">
                        <div className="price-table-header">
                            <span>Treatment</span>
                            <span>Starting Price</span>
                        </div>
                        {priceList.map(([treatment, price]) => (
                            <div className="price-row reveal" key={treatment}>
                                <span>{treatment}</span>
                                <span>{price}</span>
                            </div>
                        ))}
                    </div>
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '1.5rem' }}>
                        * Prices are in Indian Rupees (₹) and include GST. Free consultation available.
                    </p>
                </div>
            </section>

            <section className="cta-banner">
                <div className="cta-inner">
                    <h2>Not Sure Which Plan is Right?</h2>
                    <p>Book a free consultation and we'll recommend the best option for your needs.</p>
                    <Link to="/contact" className="btn-primary" style={{ background: 'white', color: 'var(--teal-dark)' }}>
                        Get a Free Estimate
                    </Link>
                </div>
            </section>
        </div>
    )
}
