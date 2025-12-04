import React from 'react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';

function Contact() {
    const whatsappNumber = '919840372126';
    const whatsappMessage = encodeURIComponent('Hello! I need help with insurance services.');
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    return (
        <div className="page">
            {/* Hero Section */}
            <Hero
                title="Talk to Ramaswamy"
                subtitle="We're Here to Help"
                description="We are here to help you choose the perfect insurance plan."
                className="hero-secondary"
            />

            {/* Contact Info & Form Section */}
            <section className="section contact-section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Information */}
                        <div className="contact-info-card">
                            <h2 className="contact-card-title">Contact Details</h2>

                            <div className="contact-detail">
                                <div className="contact-icon">📞</div>
                                <div className="contact-text">
                                    <h4 className="contact-label">Mobile</h4>
                                    <a href="tel:+919840372126" className="contact-value">9840372126</a>
                                </div>
                            </div>

                            <div className="contact-detail">
                                <div className="contact-icon">📍</div>
                                <div className="contact-text">
                                    <h4 className="contact-label">Location</h4>
                                    <p className="contact-value">Chennai</p>
                                </div>
                            </div>

                            <div className="contact-detail">
                                <div className="contact-icon">⏰</div>
                                <div className="contact-text">
                                    <h4 className="contact-label">Office Timing</h4>
                                    <p className="contact-value">Monday – Saturday: 9 AM to 9 PM</p>
                                    <p className="contact-value">Sunday: Available on WhatsApp</p>
                                </div>
                            </div>

                            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-full">
                                <span>💬 Chat on WhatsApp – Get Quick Help</span>
                            </a>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-card">
                            <h2 className="contact-card-title">Request a Quote</h2>
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Contact;
