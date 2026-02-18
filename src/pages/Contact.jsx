import { useState } from 'react'
import useReveal from '../hooks/useReveal'

const faqs = [
    { q: 'Do you accept walk-in patients?', a: 'We welcome walk-ins for urgent dental needs, but we recommend booking an appointment to minimize wait times and ensure our specialists are available for your specific treatment.' },
    { q: 'What insurance plans do you accept?', a: 'We accept most major insurance plans including Star Health, HDFC ERGO, Niva Bupa, and many corporate health plans. Contact us to verify your specific coverage.' },
    { q: 'Is teeth whitening safe?', a: 'Yes, professional in-office whitening is completely safe when performed by our trained dental team. We use clinically proven whitening agents and protect your gums throughout the procedure.' },
    { q: 'How long does an implant procedure take?', a: 'The implant placement surgery takes about 1–2 hours. The full process, including healing and crown placement, typically takes 3–6 months for optimal results.' },
    { q: 'Do you offer payment plans?', a: 'Yes! We offer 0% interest EMI options through major banks and NBFCs for treatments above ₹20,000. Ask our front desk team for details.' },
]

export default function Contact() {
    const pageRef = useReveal()
    const [openFaq, setOpenFaq] = useState(null)
    const [bookForm, setBookForm] = useState({ name: '', phone: '', email: '', service: '', date: '', time: '' })
    const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' })

    const handleBook = (e) => {
        e.preventDefault()
        window.showToast?.('Appointment request sent! We\'ll confirm within 2 hours.')
        setBookForm({ name: '', phone: '', email: '', service: '', date: '', time: '' })
    }

    const handleContact = (e) => {
        e.preventDefault()
        window.showToast?.('Message sent! We\'ll get back to you within 24 hours.')
        setContactForm({ name: '', email: '', subject: '', message: '' })
    }

    return (
        <div ref={pageRef}>
            <div className="page-hero">
                <span className="section-tag">Get in Touch</span>
                <h1 className="section-title">Book Your <em>Appointment</em></h1>
                <p>We're here to help. Reach out to schedule a visit or ask any questions.</p>
            </div>

            <section className="contact-section">
                <div className="section-container">
                    {/* Info Cards */}
                    <div className="contact-cards-row">
                        <div className="contact-info-card reveal">
                            <div className="cic-icon">📍</div>
                            <h3>Address</h3>
                            <p>100 Feet Road, Indiranagar<br />Bangalore, KA 560038</p>
                            <a href="https://maps.google.com/?q=Indiranagar+Bangalore" target="_blank" rel="noreferrer" className="cic-link">Get Directions →</a>
                        </div>
                        <div className="contact-info-card reveal" data-delay="100">
                            <div className="cic-icon">📞</div>
                            <h3>Phone</h3>
                            <p>+91 (80) 4555-0192</p>
                            <a href="tel:+918045550192" className="cic-link">Call Now →</a>
                        </div>
                        <div className="contact-info-card reveal" data-delay="200">
                            <div className="cic-icon">✉️</div>
                            <h3>Email</h3>
                            <p>hello@pearlsmile.in</p>
                            <a href="mailto:hello@pearlsmile.in" className="cic-link">Send Email →</a>
                        </div>
                    </div>

                    {/* Forms + Map */}
                    <div className="contact-grid">
                        {/* Booking Form */}
                        <div id="booking" className="form-card reveal">
                            <h2>Book an Appointment</h2>
                            <p>Fill out the form and we'll confirm your slot within 2 hours.</p>
                            <form onSubmit={handleBook}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Full Name *</label>
                                        <input type="text" required placeholder="Your name" value={bookForm.name} onChange={e => setBookForm(f => ({ ...f, name: e.target.value }))} />
                                    </div>
                                    <div className="form-group">
                                        <label>Phone *</label>
                                        <input type="tel" required placeholder="+91 98765 43210" value={bookForm.phone} onChange={e => setBookForm(f => ({ ...f, phone: e.target.value }))} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" placeholder="your@email.com" value={bookForm.email} onChange={e => setBookForm(f => ({ ...f, email: e.target.value }))} />
                                </div>
                                <div className="form-group">
                                    <label>Service *</label>
                                    <select required value={bookForm.service} onChange={e => setBookForm(f => ({ ...f, service: e.target.value }))}>
                                        <option value="">Select a service...</option>
                                        <option>Cosmetic Dentistry</option>
                                        <option>Orthodontics / Invisalign</option>
                                        <option>Dental Implants</option>
                                        <option>General Checkup & Cleaning</option>
                                        <option>Teeth Whitening</option>
                                        <option>Oral Surgery</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Preferred Date *</label>
                                        <input type="date" required value={bookForm.date} onChange={e => setBookForm(f => ({ ...f, date: e.target.value }))} />
                                    </div>
                                    <div className="form-group">
                                        <label>Preferred Time</label>
                                        <select value={bookForm.time} onChange={e => setBookForm(f => ({ ...f, time: e.target.value }))}>
                                            <option value="">Any time</option>
                                            <option>9:00 AM – 11:00 AM</option>
                                            <option>11:00 AM – 1:00 PM</option>
                                            <option>2:00 PM – 4:00 PM</option>
                                            <option>4:00 PM – 7:00 PM</option>
                                        </select>
                                    </div>
                                </div>
                                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                    Request Appointment
                                </button>
                            </form>
                        </div>

                        {/* Map + Contact Form */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {/* Map */}
                            <div className="map-card reveal" data-delay="100">
                                <div className="map-visual">
                                    <div className="map-grid" />
                                    <div className="map-pin">
                                        <div className="map-pin-dot" />
                                        <div className="map-pin-pulse" />
                                    </div>
                                    <div className="map-info-box">
                                        <strong>PearlSmile Dental</strong>
                                        <span>100 Feet Rd, Indiranagar</span>
                                        <span>Bangalore, KA 560038</span>
                                    </div>
                                </div>
                                <div className="map-card-body">
                                    <h3 style={{ marginBottom: '0.5rem' }}>Clinic Hours</h3>
                                    <div className="hours-grid">
                                        <div className="hours-row"><span>Mon – Fri</span><span>9 AM – 7 PM</span></div>
                                        <div className="hours-row"><span>Saturday</span><span>9 AM – 5 PM</span></div>
                                        <div className="hours-row"><span>Sunday</span><span>10 AM – 2 PM</span></div>
                                        <div className="hours-row"><span>Emergency</span><span>24 / 7</span></div>
                                    </div>
                                    <a href="https://maps.google.com/?q=PearlSmile+Dental+Indiranagar+Bangalore" target="_blank" rel="noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', display: 'flex' }}>
                                        📍 Open in Google Maps
                                    </a>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div className="form-card reveal" data-delay="150">
                                <h2>Send a Message</h2>
                                <p>Have a question? We'll reply within 24 hours.</p>
                                <form onSubmit={handleContact}>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Name *</label>
                                            <input type="text" required placeholder="Your name" value={contactForm.name} onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))} />
                                        </div>
                                        <div className="form-group">
                                            <label>Email *</label>
                                            <input type="email" required placeholder="your@email.com" value={contactForm.email} onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))} />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Subject</label>
                                        <input type="text" placeholder="How can we help?" value={contactForm.subject} onChange={e => setContactForm(f => ({ ...f, subject: e.target.value }))} />
                                    </div>
                                    <div className="form-group">
                                        <label>Message *</label>
                                        <textarea required placeholder="Tell us more..." value={contactForm.message} onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))} />
                                    </div>
                                    <button type="submit" className="btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="faq-section">
                <div className="section-container">
                    <div className="section-header reveal">
                        <span className="section-tag">FAQ</span>
                        <h2 className="section-title">Common <em>Questions</em></h2>
                    </div>
                    <div className="faq-list">
                        {faqs.map((f, i) => (
                            <div className={`faq-item reveal ${openFaq === i ? 'open' : ''}`} key={f.q} data-delay={i * 80}>
                                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                    {f.q}
                                    <span className="faq-icon">+</span>
                                </button>
                                <div className="faq-answer"><p>{f.a}</p></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
