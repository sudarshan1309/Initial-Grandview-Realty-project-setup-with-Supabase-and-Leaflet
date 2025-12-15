import Link from 'next/link';

export default function HomePage() {
    return (
        <>
            <section className="hero-section">
                <div className="hero-background">
                    <img src="/images/house-1.jpg" alt="Luxury Property" />
                </div>
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <div className="hero-text">
                        <div className="hero-tag">BOUTIQUE LUXURY REAL ESTATE</div>
                        <h1 className="hero-title">
                            Discover Your <span>Dream Home</span> With Grandview Realty
                        </h1>
                        <p className="hero-subtitle">
                            Experience unparalleled luxury living with our exclusive collection of premium properties.
                        </p>
                        <div className="hero-buttons">
                            <Link href="/contact/schedule" className="btn btn-primary">
                                <i className="fas fa-calendar-alt"></i> Schedule Consultation
                            </Link>
                            <Link href="/properties" className="btn btn-secondary">
                                <i className="fas fa-search"></i> View Listings
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <h2>Our Specialized Expertise</h2>
                    </div>
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon"><i className="fas fa-hand-holding-dollar"></i></div>
                            <h3>Luxury Home Sales</h3>
                            <p>Expert guidance and market analysis for high-value residential properties.</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon"><i className="fas fa-house-user"></i></div>
                            <h3>Premium Rental Management</h3>
                            <p>Full-service leasing and management solutions for owners and seamless tenant placement.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}