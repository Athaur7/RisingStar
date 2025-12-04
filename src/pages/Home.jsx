import React from 'react';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import ServiceCard from '../components/ServiceCard';

// Feature images
import professionalServiceImg from '../assets/features/professional_service.png';
import fastClaimImg from '../assets/features/fast_claim.png';
import transparentGuidanceImg from '../assets/features/transparent_guidance.png';
import affordablePolicyImg from '../assets/features/affordable_policy.png';

// Service images
import licInsuranceImg from '../assets/services/lic_insurance.png';
import healthInsuranceImg from '../assets/services/health_insurance.png';
import motorInsuranceImg from '../assets/services/motor_insurance.png';

function Home() {
  const whatsappNumber = '919840372126';
  const whatsappMessage = encodeURIComponent('Hello! I would like to know more about your insurance services.');
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="page">
      {/* Hero Section */}
      <Hero
        title="Welcome to Rising Star Insurance Services"
        subtitle="Secure your family's future today!"
        description="Trusted insurance solutions for every need."
      >
        <div className="cta-buttons">
          <button className="btn btn-secondary" onClick={() => scrollToSection('services')}>
            <span>⭐ LIC Plans</span>
          </button>
          <button className="btn btn-secondary" onClick={() => scrollToSection('services')}>
            <span>🏥 Star Health Plans</span>
          </button>
          <button className="btn btn-secondary" onClick={() => scrollToSection('services')}>
            <span>🛡️ General Insurance</span>
          </button>
          <button className="btn btn-secondary" onClick={() => scrollToSection('services')}>
            <span>🔄 Renew Policy</span>
          </button>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <span>💬 Contact Now (WhatsApp)</span>
          </a>
        </div>
      </Hero>

      {/* Why Choose Us Section */}
      <section className="features section" id="why-choose-us">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <FeatureCard
              image={professionalServiceImg}
              title="100% Professional & Trusted Service"
              description="Delivering reliable and professional insurance solutions with complete transparency."
            />
            <FeatureCard
              image={fastClaimImg}
              title="Fast Claim Support"
              description="Quick and hassle-free claim processing to ensure you get what you deserve when you need it."
            />
            <FeatureCard
              image={transparentGuidanceImg}
              title="Transparent Guidance"
              description="Clear, honest advice with no hidden terms to help you make informed decisions."
            />
            <FeatureCard
              image={affordablePolicyImg}
              title="Affordable Policy Options"
              description="Flexible and budget-friendly insurance plans tailored to your financial needs."
            />
          </div>
        </div>
      </section>

      {/* Our Core Services Section */}
      <section className="services section" id="services">
        <div className="container">
          <h2 className="section-title">Our Core Services</h2>
          <div className="services-grid">
            <ServiceCard
              image={licInsuranceImg}
              title="LIC Life Insurance"
              description="Protect your life, wealth, and future with comprehensive LIC life insurance plans. From term insurance to endowment policies, we offer tailored solutions to secure your family's financial well-being for generations to come."
            />
            <ServiceCard
              image={healthInsuranceImg}
              title="Star Health Insurance"
              description="Access the best cashless hospital network and enjoy fast claim settlements. Star Health Insurance provides comprehensive health coverage with extensive benefits, ensuring you and your family get quality healthcare without financial stress."
            />
            <ServiceCard
              image={motorInsuranceImg}
              title="Motor & General Insurance"
              description="Complete protection for your car, bike, home, travel, and business needs. Our general insurance solutions offer comprehensive coverage with competitive premiums and excellent customer service."
            />
          </div>
        </div>
      </section>

      {/* Customer Promise Section */}
      <section className="promise section" id="promise">
        <div className="container">
          <div className="promise-content">
            <h2 className="promise-title">Customer Promise</h2>
            <p className="promise-text">We guide you like family, not just clients.</p>
            <div className="promise-highlight">Your protection is our responsibility.</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
