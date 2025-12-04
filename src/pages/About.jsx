import React from 'react';
import Hero from '../components/Hero';

function About() {
  return (
    <div className="page">
      {/* Hero Section */}
      <Hero
        title="About Rising Star Insurance Services"
        subtitle="Your Trusted Insurance Partner"
        description="Dedicated to providing transparent and personalized insurance solutions for every individual and family."
        className="hero-secondary"
      />

      {/* About Company Section */}
      <section className="section about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content-card">
              <div className="section-header">
                <span className="section-subtitle">Who We Are</span>
                <h2 className="section-title-left">Rising Star Insurance Services</h2>
              </div>
              <p className="about-text">
                We are dedicated to providing <span className="highlight-text">trusted, transparent, and personalized</span> insurance solutions for every individual and family.
              </p>
              <p className="about-text">
                As authorized partners of <strong>LIC of India</strong> and <strong>Star Health Insurance</strong>, we offer the best plans with unbeatable service and lifelong support.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Claim Support</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Assistance</span>
                </div>
              </div>
            </div>
            <div className="about-visual">
              <div className="visual-card">
                <div className="visual-icon">🤝</div>
                <h3>Trusted Partner</h3>
                <p>Building relationships that last a lifetime.</p>
              </div>
              <div className="visual-card visual-card-alt">
                <div className="visual-icon">🛡️</div>
                <h3>Secure Future</h3>
                <p>Protecting what matters most to you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Ramaswamy Section */}
      <section className="section advisor-section">
        <div className="container">
          <div className="advisor-card glass-effect">
            <div className="advisor-header">
              <div className="advisor-avatar">
                <span>R</span>
              </div>
              <div className="advisor-info">
                <h2 className="advisor-name">Ramaswamy</h2>
                <p className="advisor-title">Senior Insurance Advisor</p>
              </div>
            </div>
            <div className="advisor-content">
              <div className="credentials-grid">
                <div className="credential-item">
                  <div className="credential-icon">🏆</div>
                  <div className="credential-text">Certified LIC Advisor</div>
                </div>
                <div className="credential-item">
                  <div className="credential-icon">🏥</div>
                  <div className="credential-text">Certified Star Health Associate</div>
                </div>
                <div className="credential-item">
                  <div className="credential-icon">💼</div>
                  <div className="credential-text">Expert Financial Planning</div>
                </div>
                <div className="credential-item">
                  <div className="credential-icon">🗣️</div>
                  <div className="credential-text">Clear & Honest Guidance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section mission-vision-section">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mv-card mission-card">
              <div className="mv-icon-wrapper">
                <div className="mv-icon">🎯</div>
              </div>
              <h3 className="mv-title">Our Mission</h3>
              <p className="mv-text">
                To empower families with financial security and peace of mind through tailored insurance solutions that stand the test of time.
              </p>
            </div>
            <div className="mv-card vision-card">
              <div className="mv-icon-wrapper">
                <div className="mv-icon">🌟</div>
              </div>
              <h3 className="mv-title">Our Vision</h3>
              <p className="mv-text">
                To be the most trusted and customer-centric insurance service provider in Tamil Nadu, known for integrity and excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different Section */}
      <section className="section differentiators-section">
        <div className="container">
          <h2 className="section-title">Why We Stand Out</h2>
          <div className="differentiators-grid">
            <div className="differentiator-card">
              <div className="diff-icon">💡</div>
              <h4 className="diff-title">Honest Suggestions</h4>
              <p className="diff-desc">We recommend only what you truly need.</p>
            </div>
            <div className="differentiator-card">
              <div className="diff-icon">🔒</div>
              <h4 className="diff-title">No Hidden Conditions</h4>
              <p className="diff-desc">Complete transparency in every policy.</p>
            </div>
            <div className="differentiator-card">
              <div className="diff-icon">⚡</div>
              <h4 className="diff-title">Fast Renewal Help</h4>
              <p className="diff-desc">Quick and hassle-free policy renewals.</p>
            </div>
            <div className="differentiator-card">
              <div className="diff-icon">📱</div>
              <h4 className="diff-title">24×7 WhatsApp Support</h4>
              <p className="diff-desc">Always available to answer your queries.</p>
            </div>
            <div className="differentiator-card">
              <div className="diff-icon">🤝</div>
              <h4 className="diff-title">Full Claim Support</h4>
              <p className="diff-desc">We stand by you until settlement.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
