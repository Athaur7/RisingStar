import React, { useState } from 'react';

function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        insuranceType: 'LIC',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Create WhatsApp message
        const whatsappNumber = '919840372126';
        const message = `
*New Quote Request*

Name: ${formData.name}
Mobile: ${formData.mobile}
Insurance Type: ${formData.insuranceType}

Message: ${formData.message}
    `.trim();

        const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        // Open WhatsApp in new tab
        window.open(whatsappLink, '_blank');

        // Reset form
        setTimeout(() => {
            setFormData({
                name: '',
                mobile: '',
                insuranceType: 'LIC',
                message: ''
            });
            setIsSubmitting(false);
        }, 1000);
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="name" className="form-label">Name *</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                />
            </div>

            <div className="form-group">
                <label htmlFor="mobile" className="form-label">Mobile Number *</label>
                <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    className="form-input"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                />
            </div>

            <div className="form-group">
                <label htmlFor="insuranceType" className="form-label">Type of Insurance *</label>
                <select
                    id="insuranceType"
                    name="insuranceType"
                    className="form-input"
                    value={formData.insuranceType}
                    onChange={handleChange}
                    required
                >
                    <option value="LIC">LIC</option>
                    <option value="Health Insurance">Health Insurance</option>
                    <option value="Car / Bike">Car / Bike</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                    id="message"
                    name="message"
                    className="form-input form-textarea"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Tell us about your requirements..."
                ></textarea>
            </div>

            <button
                type="submit"
                className="btn btn-primary btn-submit"
                disabled={isSubmitting}
            >
                <span>{isSubmitting ? 'Sending...' : '💬 Send via WhatsApp'}</span>
            </button>
        </form>
    );
}

export default ContactForm;
