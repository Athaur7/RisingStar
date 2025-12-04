import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImage from '../assets/logo.png';

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const whatsappNumber = '919840372126';
    const whatsappMessage = encodeURIComponent('Hello! I would like to know more about your insurance services.');
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    const isActive = (path) => location.pathname === path;

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        { path: '/lic-plans', label: 'LIC Plans' },
        { path: '/star-health', label: 'Star Health' },
        { path: '/contact', label: 'Contact' }
    ];

    return (
        <header className="header">
            <div className="container header-content">
                <div className="brand">
                    <Link to="/">
                        <img src={logoImage} alt="Rising Star Insurance Services" className="brand-logo" />
                    </Link>
       
                </div>

                {/* Desktop Navigation */}
                <nav className="nav-desktop">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="nav-link nav-link-whatsapp">
                        💬 WhatsApp
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
                    <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
                </button>
            </div>

            {/* Mobile Navigation */}
            <nav className={`nav-mobile ${isMenuOpen ? 'open' : ''}`}>
                {navLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link nav-link-whatsapp"
                    onClick={() => setIsMenuOpen(false)}
                >
                    💬 WhatsApp
                </a>
            </nav>
        </header>
    );
}

export default Header;
