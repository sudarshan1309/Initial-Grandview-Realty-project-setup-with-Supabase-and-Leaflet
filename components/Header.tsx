import Link from 'next/link';

export default function Header() {
    return (
        <header className="main-header">
            <div className="container header-content">
                <Link href="/" className="logo-link">
                    <img src="/images/Grandview-Logo.png" alt="Grandview Realty Logo" className="header-logo" />
                </Link>
                <nav className="nav-menu">
                    <Link href="/properties">Properties</Link>
                    <Link href="/about">About</Link>
                    <Link href="/contact">Contact</Link>
                </nav>
                <div className="cta-buttons">
                    <Link href="/contact/schedule" className="btn btn-secondary">
                        <i className="fas fa-calendar-alt"></i> Schedule Tour
                    </Link>
                </div>
            </div>
        </header>
    );
}