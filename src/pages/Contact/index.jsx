import React, { useState, useEffect, useRef } from 'react';
import SEO from '../../components/common/SEO/SEO';
import Button from '../../components/buttons/Button/Button';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Use a ref to focus the success state for accessibility
  const successRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (isSuccess && successRef.current) {
      successRef.current.focus();
    }
  }, [isSuccess]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.reason) {
      newErrors.reason = 'Please select a reason for your inquiry.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Please provide a bit more detail (minimum 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for field on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isSubmitting) return;

    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate frontend-only submission
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1200);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', reason: '', message: '' });
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <div className="contact-page">
      <SEO 
        title="MACHÁ — Contact"
        description="Get in touch with MACHÁ. We are here to answer your questions about our matcha, sourcing, and wholesale opportunities."
      />

      {/* SECTION 1: HERO */}
      <section className="contact-hero" aria-label="Contact">
        <div className="container">
          <span className="uppercase-tracking text-muted">Get In Touch</span>
          <h1 className="text-display-1 contact-hero-title">
            Let's stay connected.
          </h1>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.125rem' }}>
            Whether you have a question about our sourcing, a partnership inquiry, or feedback on your experience, we would love to hear from you.
          </p>
        </div>
      </section>

      {/* SECTION 2 & 3: SPLIT LAYOUT (INTRO + FORM) */}
      <section className="contact-split-section" aria-label="Contact Information and Form">
        <div className="container">
          <div className="contact-layout">
            
            <div className="contact-intro-content">
              <h2 className="text-h2 contact-intro-title">How can we help?</h2>
              <p className="contact-intro-text">
                Our direct communication lines are currently in development as we prepare our spaces. In the meantime, the most secure and direct way to reach our team is through this form.
              </p>
              
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="contact-method-title uppercase-tracking" style={{ fontSize: '0.75rem' }}>General Inquiries</div>
                  <div className="text-muted">Questions about orders, matcha grades, or our online menu.</div>
                </div>
                <div className="contact-method">
                  <div className="contact-method-title uppercase-tracking" style={{ fontSize: '0.75rem' }}>Wholesale & Partnerships</div>
                  <div className="text-muted">Collaborations and supplying MACHÁ to your establishment.</div>
                </div>
                <div className="contact-method">
                  <div className="contact-method-title uppercase-tracking" style={{ fontSize: '0.75rem' }}>Locations</div>
                  <div className="text-muted">Information regarding our upcoming physical spaces.</div>
                </div>
              </div>
            </div>

            <div className="contact-form-container">
              {isSuccess ? (
                <div className="form-success-state" tabIndex="-1" ref={successRef}>
                  <svg className="success-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <h3 className="text-h2 success-title">Message Received</h3>
                  <p className="text-muted" style={{ marginBottom: 'var(--space-6)' }}>
                    Thank you for reaching out. A member of the MACHÁ team will review your inquiry and respond shortly.
                  </p>
                  <Button type="button" variant="secondary" onClick={handleReset}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Name <span className="form-required" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      autoComplete="name"
                    />
                    {errors.name && <span id="name-error" className="form-error" role="alert">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email <span className="form-required" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      autoComplete="email"
                    />
                    {errors.email && <span id="email-error" className="form-error" role="alert">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="reason" className="form-label">
                      Reason for Inquiry <span className="form-required" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="reason"
                      name="reason"
                      className="form-select"
                      value={formData.reason}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.reason}
                      aria-describedby={errors.reason ? "reason-error" : undefined}
                    >
                      <option value="" disabled>Select a topic...</option>
                      <option value="general">General Inquiry</option>
                      <option value="order">My Order</option>
                      <option value="wholesale">Wholesale & Partnerships</option>
                      <option value="locations">Locations</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.reason && <span id="reason-error" className="form-error" role="alert">{errors.reason}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Message <span className="form-required" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-textarea"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && <span id="message-error" className="form-error" role="alert">{errors.message}</span>}
                  </div>

                  <div style={{ marginTop: 'var(--space-2)' }}>
                    <Button 
                      type="submit" 
                      variant="primary" 
                      disabled={isSubmitting}
                      style={{ width: '100%', opacity: isSubmitting ? 0.7 : 1 }}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: LOCATION CTA */}
      <section className="contact-cta-section" aria-label="Locations">
        <div className="container">
          <h2 className="text-h2" style={{ color: 'var(--color-primary-dark)', marginBottom: 'var(--space-2)' }}>
            Visit MACHÁ
          </h2>
          <p className="text-muted" style={{ marginBottom: 'var(--space-6)' }}>
            Find out more about our upcoming spaces and concept flagship in Kyoto.
          </p>
          <Button to="/locations" variant="secondary">
            View Locations
          </Button>
        </div>
      </section>

      {/* SECTION 5: FINAL CTA */}
      <section className="contact-cta-section" style={{ backgroundColor: 'var(--color-background)', paddingTop: 0 }} aria-label="Menu">
        <div className="container">
          <h2 className="text-h2" style={{ color: 'var(--color-primary-dark)', marginBottom: 'var(--space-2)' }}>
            Experience Our Matcha
          </h2>
          <p className="text-muted" style={{ marginBottom: 'var(--space-6)' }}>
            Our full collection is available for order online.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center' }}>
            <Button to="/menu" variant="primary">
              Explore the Menu
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
