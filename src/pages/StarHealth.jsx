import React from 'react';
import Hero from '../components/Hero';
import PlanCard from '../components/PlanCard';

function StarHealth() {
    const whatsappNumber = '919840372126';
    const whatsappMessage = encodeURIComponent('Hello! I would like to know more about Star Health Insurance plans.');
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    return (
        <div className="page">
            {/* Hero Section */}
            <Hero
                title="Star Health Insurance"
                subtitle="Your Health, Our Priority"
                description="Comprehensive health coverage with cashless treatment and fast claim settlements."
                className="hero-health"
            >
                <div className="hero-badges">
                    <span className="hero-badge">🏥 14,000+ Network Hospitals</span>
                    <span className="hero-badge">⚡ Fast Claim Settlement</span>
                </div>
            </Hero>

            {/* Top Star Health Plans Section */}
            <section className="section plans-section">
                <div className="container">
                    <div className="section-header-center">
                        <span className="section-subtitle">Best Selling Plans</span>
                        <h2 className="section-title">Choose Your Protection</h2>
                        <p className="section-desc">Tailored health plans to meet every family's unique needs.</p>
                    </div>

                    <div className="plans-grid-featured">
                        <div className="plan-card-featured">
                            <div>
                                <img src="https://5.imimg.com/data5/TQ/QU/SR/SELLER-22065380/star-family-health-optima-500x500.jpg" alt="Rising Star" className="plan-icon" />
                            </div>
                            <h3 className="plan-title">Family Health Optima</h3>
                            <p className="plan-desc">Single policy for the entire family with auto-restoration of sum insured.</p>
                            <ul className="plan-features">
                                <li>✓ 3x Automatic Restoration</li>
                                <li>✓ Newborn Baby Cover</li>
                                <li>✓ Health Check-up Benefit</li>
                            </ul>
                            <a href={whatsappLink} className="btn btn-sm btn-health-outline">Get Quote</a>
                        </div>

                        <div className="plan-card-featured">
                            <div>
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVHjto_b5kvTER9L3RO1c_4OV7KML72B0KIw&s" alt="Rising Star" className="plan-icon" />
                            </div>
                            <h3 className="plan-title">Comprehensive Policy</h3>
                            <p className="plan-desc">Complete coverage with no sub-limits on room rent and many bonuses.</p>
                            <ul className="plan-features">
                                <li>✓ No Room Rent Capping</li>
                                <li>✓ Air Ambulance Cover</li>
                                <li>✓ Dental & Ophthalmic Cover</li>
                            </ul>
                            <a href={whatsappLink} className="btn btn-sm btn-health-outline">Get Quote</a>
                        </div>

                        <div className="plan-card-featured">
                            <div>
                                <img src="https://prodcdn.wishfin.com/media/images/star-women-care-insu-1712598719.jpg" alt="Rising Star" className="plan-icon" />
                            </div>
                            <h3 className="plan-title">Women Care Policy</h3>
                            <p className="plan-desc">Dedicated health insurance designed specifically for women.</p>
                            <ul className="plan-features">
                                <li>✓ Maternity Cover</li>
                                <li>✓ Child Care Benefits</li>
                                <li>✓ Assisted Reproduction</li>
                            </ul>
                            <a href={whatsappLink} className="btn btn-sm btn-health-outline">Get Quote</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Star Health Section - New Premium Model */}
            <section className="section benefits-section-premium">
                <div className="container">
                    <div className="section-header-center">
                        <span className="section-subtitle">The Star Advantage</span>
                        <h2 className="section-title">Why India Trusts Star Health</h2>
                        <p className="section-desc">Experience the gold standard in health insurance with unmatched service and reliability.</p>
                    </div>

                    <div className="premium-features-grid">
                        <div className="feature-card-premium">
                            <div className="fcp-icon">🏥</div>
                            <h3>14,000+ Hospitals</h3>
                            <p>Access cashless treatment at the largest network of hospitals across India.</p>
                        </div>
                        <div className="feature-card-premium">
                            <div className="fcp-icon">⚡</div>
                            <h3>Fastest Claims</h3>
                            <p>90% of cashless claims settled in less than 2 hours.</p>
                        </div>
                        <div className="feature-card-premium">
                            <div className="fcp-icon">👨‍⚕️</div>
                            <h3>Free Tele-Health</h3>
                            <p>Unlimited free consultations with expert doctors anytime, anywhere.</p>
                        </div>
                        <div className="feature-card-premium">
                            <div className="fcp-icon">🏆</div>
                            <h3>Award Winning</h3>
                            <p>Recognized as the 'Best Health Insurance Provider' multiple years in a row.</p>
                        </div>
                    </div>

                    <div className="cta-center mt-xl">
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-health btn-large pulse-animation">
                            <span>💬 Get Your Health Plan Now</span>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default StarHealth;
