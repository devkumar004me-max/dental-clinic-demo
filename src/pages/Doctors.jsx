import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'

const doctors = [
    {
        name: 'Dr. Sarah Mitchell', specialty: 'Cosmetic Dentist', rating: '4.9',
        img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600',
        credentials: ['MDS, Manipal', 'AACD Member'],
        bio: "Dr. Mitchell is an expert in aesthetic dentistry with over 12 years of experience specializing in smile transformations. She has been recognized as one of Bangalore's top cosmetic dentists for five consecutive years. Her philosophy centers on creating smiles that are not only beautiful but also harmonious with each patient's unique facial features.",
        specializations: ['Porcelain Veneers', 'Smile Makeovers', 'Teeth Whitening', 'Dental Bonding'],
        gradient: 'linear-gradient(135deg, #B2D8D8 0%, #008080 100%)',
        initials: 'SM',
    },
    {
        name: 'Dr. James Chen', specialty: 'Oral Surgeon', rating: '5.0',
        img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
        credentials: ['MDS, AIIMS', 'ADA Fellow'],
        bio: 'Dr. Chen completed his dental residency at AIIMS and specializes in complex oral surgeries. With a 98% implant success rate, he is a leading expert in full-mouth reconstructions in South India. He specializes in minimally invasive surgical techniques that dramatically reduce recovery time.',
        specializations: ['Dental Implants', 'Wisdom Teeth', 'Bone Grafting', 'Full-Mouth Reconstruction'],
        gradient: 'linear-gradient(135deg, #4A90E2 0%, #1a5276 100%)',
        initials: 'JC',
    },
    {
        name: 'Dr. Aisha Patel', specialty: 'Orthodontist', rating: '4.8',
        img: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=600',
        credentials: ['MDS, GDC', 'AAO Member'],
        bio: 'Dr. Patel is an Invisalign Diamond Provider and has helped thousands of patients in Bangalore achieve perfectly aligned smiles using modern orthodontic techniques. With 9+ years of experience, she creates treatment plans that fit seamlessly into her patients\' busy lifestyles.',
        specializations: ['Invisalign', 'Traditional Braces', 'Retainers', 'Bite Correction'],
        gradient: 'linear-gradient(135deg, #d4a8c7 0%, #8e44ad 100%)',
        initials: 'AP',
    },
]

const values = [
    { icon: '🔬', title: 'Advanced Technology', desc: 'We invest in the latest dental technology — from 3D cone beam CT scanners to digital impressions — for more precise, comfortable treatments.' },
    { icon: '💚', title: 'Patient-First Care', desc: 'Every decision we make is guided by what\'s best for our patients. We take the time to listen, educate, and create personalized treatment plans.' },
    { icon: '🏆', title: 'Clinical Excellence', desc: 'Our team holds advanced certifications and regularly attends continuing education programs to stay at the forefront of dental medicine.' },
]

export default function Doctors() {
    const pageRef = useReveal()

    return (
        <div ref={pageRef}>
            <div className="page-hero">
                <span className="section-tag">Meet the Team</span>
                <h1 className="section-title">Our <em>Expert Doctors</em></h1>
                <p>Board-certified specialists with decades of combined experience, dedicated to your smile.</p>
            </div>

            <section style={{ padding: '4rem 0' }}>
                <div className="section-container">
                    <div className="doctors-grid">
                        {doctors.map((d, i) => (
                            <div className="doctor-full-card reveal" key={d.name} data-delay={i * 100}>
                                <div className="dfc-photo" style={{ background: d.gradient }}>
                                    <img src={d.img} alt={d.name} onError={e => { e.target.style.display = 'none' }} />
                                    <span className="dfc-initials">{d.initials}</span>
                                    <div className="dfc-rating">★ {d.rating}</div>
                                </div>
                                <div className="dfc-info">
                                    <div className="dfc-header">
                                        <div>
                                            <h2 className="dfc-name">{d.name}</h2>
                                            <span className="dfc-specialty">{d.specialty}</span>
                                        </div>
                                        <div className="dfc-credentials-inline">
                                            {d.credentials.map(c => <span className="credential" key={c}>{c}</span>)}
                                        </div>
                                    </div>
                                    <p className="dfc-bio">{d.bio}</p>
                                    <div className="dfc-specializations">
                                        {d.specializations.map(s => <span className="spec-tag" key={s}>{s}</span>)}
                                    </div>
                                    <div style={{ marginTop: '1.5rem' }}>
                                        <Link to="/contact" className="btn-primary">Book with {d.name.split(' ')[1]}</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="clinic-values">
                <div className="section-container">
                    <div className="section-header reveal">
                        <span className="section-tag">Our Philosophy</span>
                        <h2 className="section-title">Why Choose <em>PearlSmile</em></h2>
                    </div>
                    <div className="values-grid">
                        {values.map((v, i) => (
                            <div className="value-card reveal" key={v.title} data-delay={i * 100}>
                                <div className="value-icon">{v.icon}</div>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
