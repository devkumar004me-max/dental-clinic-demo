import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <Link to="/" className="nav-logo"><span className="logo-icon">✦</span> PearlSmile</Link>
                    <p>Modern dentistry for a confident, healthy smile. Serving Bangalore since 2009.</p>
                    <div className="social-links">
                        <a href="#" className="social-link">ig</a>
                        <a href="#" className="social-link">fb</a>
                        <a href="#" className="social-link">tw</a>
                    </div>
                </div>
                <div className="footer-col">
                    <h4>Services</h4>
                    <Link to="/services#cosmetic">Cosmetic Dentistry</Link>
                    <Link to="/services#ortho">Orthodontics</Link>
                    <Link to="/services#surgery">Oral Surgery</Link>
                    <Link to="/services#general">General Care</Link>
                </div>
                <div className="footer-col">
                    <h4>Clinic</h4>
                    <Link to="/doctors">Our Doctors</Link>
                    <Link to="/pricing">Pricing</Link>
                    <Link to="/contact">Contact</Link>
                </div>
                <div className="footer-col">
                    <h4>Legal</h4>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Accessibility</a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2026 PearlSmile Dental Clinic, Bengaluru. All rights reserved.</p>
                <p>Designed with ♥ for better smiles.</p>
            </div>
        </footer>
    )
}
