import React from 'react';

function PlanCard({ planName, description, image }) {
    return (
        <div className="plan-card">
            {image && (
                <div className="plan-image-wrapper">
                    <img src={image} alt={planName} className="plan-image" />
                </div>
            )}
            <h3 className="plan-title">{planName}</h3>
            <p className="plan-description">{description}</p>
        </div>
    );
}

export default PlanCard;
