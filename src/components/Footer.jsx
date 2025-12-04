import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Company Info */}
                    <div className="footer-section">
                        <h3 className="footer-title">Rising Star Insurance Services</h3>
                        <p className="footer-description">
                            Your trusted partner for life, health, and general insurance solutions.
                        </p>
                        <p className="footer-contact">
                            📞 <a href="tel:+919840372126">9840372126</a>
                        </p>
                        <p className="footer-contact">
                            📍 Chennai
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4 className="footer-subtitle">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/lic-plans">LIC Plans</Link></li>
                            <li><Link to="/star-health">Star Health</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="footer-section">
                        <h4 className="footer-subtitle">Our Services</h4>
                        <ul className="footer-links">
                            <li>LIC Life Insurance</li>
                            <li>Star Health Insurance</li>
                            <li>Motor Insurance</li>
                            <li>General Insurance</li>
                            <li>Policy Renewal</li>
                        </ul>
                    </div>

                    {/* Office Hours */}
                    <div className="footer-section">
                        <h4 className="footer-subtitle">Office Hours</h4>
                        <p className="footer-text">Monday - Saturday</p>
                        <p className="footer-text">9:00 AM - 9:00 PM</p>
                        <p className="footer-text" style={{ marginTop: '0.5rem' }}>Sunday</p>
                        <p className="footer-text">Available on WhatsApp</p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} Rising Star Insurance Services. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
