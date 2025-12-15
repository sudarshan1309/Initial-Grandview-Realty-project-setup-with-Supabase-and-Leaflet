import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="main-footer">
            <div className="container footer-grid">
                <div className="footer-col">
                    <Link href="/" className="logo-link">
                        <img src="/images/Grandview-Logo.png" alt="Grandview Realty Logo" className="footer-logo" />
                    </Link>
                    <p>The modern approach to luxury real estate with personalized, cutting-edge service.</p>
                </div>
                <div className="footer-col">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/properties">Listings</Link></li>
                        <li><Link href="/about">Our Story</Link></li>
                        <li><Link href="/contact">Get in Touch</Link></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Contact</h4>
                    <p>123 Luxury Lane, Beverly Hills, CA 90210</p>
                    <p>Phone: (310) 555-1234</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Grandview Realty. All rights reserved.</p>
            </div>
        </footer>
    );
}