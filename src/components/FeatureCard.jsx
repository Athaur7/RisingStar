import React from 'react';

function FeatureCard({ icon, image, title, description }) {
    return (
        <div className="feature-card">
            {image ? (
                <img src={image} alt={title} className="feature-image" />
            ) : (
                <div className="feature-icon">{icon}</div>
            )}
            <h3 className="feature-title">{title}</h3>
            <p className="feature-description">{description}</p>
        </div>
    );
}

export default FeatureCard;
