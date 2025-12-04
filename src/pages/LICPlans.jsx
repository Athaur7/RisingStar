import React from 'react';
import Hero from '../components/Hero';
import PlanCard from '../components/PlanCard';

// Plan images - reusing existing assets
import licInsuranceImg from '../assets/services/lic_insurance.png';
import professionalServiceImg from '../assets/features/professional_service.png';
import affordablePolicyImg from '../assets/features/affordable_policy.png';
import fastClaimImg from '../assets/features/fast_claim.png';

function LICPlans() {
    const whatsappNumber = '919840372126';
    const whatsappMessage = encodeURIComponent('Hello! I would like to know more about LIC plans.');
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    return (
        <div className="page">
            {/* Hero Section */}
            <Hero
                title="LIC Life Insurance"
                subtitle="Secure Your Future"
                description="LIC policies give protection, savings, tax benefits, and long-term financial growth."
                className="hero-secondary"
            />

            {/* Popular LIC Plans Section */}
            <section className="section plans-section">
                <div className="container">
                    <h2 className="section-title">Popular LIC Plans</h2>
                    <div className="plans-grid">
                        <PlanCard
                            image={licInsuranceImg}
                            planName="LIC New Endowment Plan"
                            description="Savings + life protection + bonus."
                        />
                        <PlanCard
                            image={professionalServiceImg}
                            planName="LIC Money Back Plan"
                            description="Regular money-back payouts + insurance cover."
                        />
                        <PlanCard
                            image={affordablePolicyImg}
                            planName="LIC Child Plans"
                            description="Secure your child's future education."
                        />
                        <PlanCard
                            image={fastClaimImg}
                            planName="LIC Term Insurance"
                            description="High cover at low cost."
                        />
                    </div>
                </div>
            </section>

            {/* Why Choose LIC Section */}
            <section className="section benefits-section">
                <div className="container">
                    <h2 className="section-title">Why Choose LIC?</h2>
                    <div className="benefits-grid">
                        <div className="benefit-item">
                            <img src={"https://acko-cms.ackoassets.com/Long_Term_Care_06218e258a.png"} alt="Life-long Safety" className="benefit-image" />
                            <h4 className="benefit-title">Life-long Safety</h4>
                        </div>
                        <div className="benefit-item">
                            <img src={"https://www.hdfclife.com/content/dam/hdfclifeinsurancecompany/knowledge-center/images/invesment/What-are-the-best-investment-plans.jpg"} alt="Great Returns" className="benefit-image" />
                            <h4 className="benefit-title">Great Returns</h4>
                        </div>
                        <div className="benefit-item">
                            <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRThxVYQYvPI19niMZvzWw-EAL70tUh6KhNhg&s"} alt="Tax Benefits" className="benefit-image" />
                            <h4 className="benefit-title">Tax Benefits under 80C</h4>
                        </div>
                        <div className="benefit-item">
                            <img src={"https://algatesinsurance.in/wp-content/uploads/2025/07/New-Business-Premium-Life-Insurance-2025-4.png"} alt="Trusted Brand" className="benefit-image" />
                            <h4 className="benefit-title">India's Most Trusted Brand</h4>
                        </div>
                    </div>

                    <div className="cta-center">
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-large">
                            <span>💬 Get LIC Plan Quote (WhatsApp)</span>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default LICPlans;
