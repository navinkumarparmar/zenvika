import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiClock, FiMapPin, FiCheckCircle, FiSend } from 'react-icons/fi';
import Button from '../components/UI/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: 'Cybersecurity',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.message) {
      alert('Please fill in all required fields.');
      return;
    }
    setLoading(true);

    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div>
      {/* Banner / Header */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <span className="cyber-badge">Get In Touch</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '16px' }}>Contact Us</h1>
          <p style={{ maxWidth: '600px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            Have a project in mind or need a security audit? Reach out to our solutions team today.
          </p>
        </div>
      </section>

      {/* Main Form & details layout */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px' }}>
            
            {/* Lead form panel */}
            <div>
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="glass-panel"
                    style={{ borderRadius: 'var(--border-radius-md)', padding: '40px', border: '1px solid var(--border-color)' }}
                  >
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Request a Consultation</h3>
                    
                    <div className="form-group">
                      <label className="form-label" htmlFor="fullName">Full Name *</label>
                      <input
                        className="form-input"
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="email">Work Email *</label>
                      <input
                        className="form-input"
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div className="form-group">
                        <label className="form-label" htmlFor="phone">Phone Number</label>
                        <input
                          className="form-input"
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="company">Company</label>
                        <input
                          className="form-input"
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Enterprise Pvt. Ltd."
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="service">Service Interested In</label>
                      <select
                        className="form-select"
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        style={{ color: 'var(--text-primary)', backgroundColor: 'var(--bg-secondary)' }}
                      >
                        <option value="Cybersecurity">Cybersecurity Solutions</option>
                        <option value="Software Development">Software Development</option>
                        <option value="Cloud Solutions">Cloud Infrastructure</option>
                        <option value="AI & Automation">AI & Workflow Automation</option>
                        <option value="DevOps & Deployments">DevOps Support</option>
                        <option value="IT Consulting">Strategic Tech Consultation</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="message">Message *</label>
                      <textarea
                        className="form-textarea"
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="4"
                        placeholder="Describe your infrastructure goals or software requirements..."
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      disabled={loading}
                      style={{ width: '100%', marginTop: '10px' }}
                      icon={<FiSend />}
                    >
                      {loading ? 'Submitting Request...' : 'Submit Consultation Request'}
                    </Button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-panel"
                    style={{
                      borderRadius: 'var(--border-radius-md)',
                      padding: '50px 40px',
                      border: '1px solid var(--border-color)',
                      textAlign: 'center',
                    }}
                  >
                    <FiCheckCircle size={60} style={{ color: 'var(--success)', marginBottom: '24px' }} />
                    <h3 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>Request Received</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                      Thank you for contacting Zenvika. Our cybersecurity architect and consulting group will review your requirements and reach back within 1 business day.
                    </p>
                    <Button onClick={() => setSubmitted(false)} variant="secondary">
                      Send Another Message
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* General contact information panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Contact Channels</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                  Have an urgent technical support requirement or want to discuss payment details? Use our dedicated email addresses to get routed to the correct agent.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{
                      backgroundColor: 'var(--accent-light)',
                      color: 'var(--accent)',
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <FiMail />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>General & Sales Inquiry</h4>
                      <a href="mailto:contact@zenvika.com" style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: '0.95rem' }}>
                        contact@zenvika.com
                      </a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{
                      backgroundColor: 'var(--accent-light)',
                      color: 'var(--accent)',
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <FiMail />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Customer Technical Support</h4>
                      <a href="mailto:support@zenvika.com" style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: '0.95rem' }}>
                        support@zenvika.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '16px' }}>Business Hours</h3>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{
                    backgroundColor: 'var(--accent-light)',
                    color: 'var(--accent)',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <FiClock />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Monday - Friday</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                      9:30 AM - 6:30 PM (Indian Standard Time)
                    </p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      * Note: Dedicated security support is available 24/7 for clients with active SLA agreements.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '16px' }}>Headquarters</h3>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{
                    backgroundColor: 'var(--accent-light)',
                    color: 'var(--accent)',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <FiMapPin />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Ahmedabad Office</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                      4th Floor, Zenvika House, S.G. Highway<br />
                      Ahmedabad, Gujarat 380054, India
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
