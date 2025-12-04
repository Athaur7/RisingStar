import React from 'react';

function Hero({ title, subtitle, description, children, className = '' }) {
    return (
        <section className={`hero ${className}`}>
            <div className="hero-shape"></div>
            <div className="hero-shape"></div>
            <div className="hero-shape"></div>
            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title">{title}</h1>
                    {subtitle && <p className="hero-subtitle">{subtitle}</p>}
                    {description && <p className="hero-description">{description}</p>}
                    {children}
                </div>
            </div>
        </section>
    );
}

export default Hero;
