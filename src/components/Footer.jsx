import React from 'react';
import { Link } from 'react-router-dom';
import { FiShield, FiMail, FiClock, FiMapPin, FiTwitter, FiLinkedin, FiGithub } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        paddingTop: '80px',
        paddingBottom: '30px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div className="container">
        {/* Footer Top Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            marginBottom: '60px',
          }}
        >
          {/* Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                textDecoration: 'none',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '1.6rem',
                color: 'var(--text-primary)',
              }}
            >
              <FiShield style={{ color: 'var(--accent)' }} size={28} />
              <span className="text-gradient" style={{ fontWeight: 800 }}>
                Zenvika
              </span>
            </Link>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Next-generation cybersecurity, cloud infrastructure, and custom software development. We build secure, resilient, and high-performance digital ecosystems for modern enterprises.
            </p>
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-tertiary)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'color 0.2s, background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent)';
                  e.currentTarget.style.backgroundColor = 'var(--accent-light)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)';
                }}
              >
                <FiLinkedin size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-tertiary)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'color 0.2s, background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent)';
                  e.currentTarget.style.backgroundColor = 'var(--accent-light)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)';
                }}
              >
                <FiTwitter size={18} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-tertiary)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'color 0.2s, background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent)';
                  e.currentTarget.style.backgroundColor = 'var(--accent-light)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)';
                }}
              >
                <FiGithub size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Company</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link to="/" style={linkStyle}>Home</Link>
              <Link to="/about" style={linkStyle}>About Us</Link>
              <Link to="/services" style={linkStyle}>Our Services</Link>
              <Link to="/contact" style={linkStyle}>Contact Us</Link>
            </div>
          </div>

          {/* Services */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Solutions</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link to="/solutions/cybersecurity" style={linkStyle}>Cybersecurity</Link>
              <Link to="/solutions/cloud" style={linkStyle}>Cloud Infrastructure</Link>
              <Link to="/solutions/software" style={linkStyle}>Software Development</Link>
              <Link to="/services" style={linkStyle}>AI & DevOps Services</Link>
            </div>
          </div>

          {/* Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contact Info</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiMail size={16} style={{ color: 'var(--accent)' }} />
                <div>
                  <a href="mailto:contact@zenvika.com" style={{ color: 'inherit', textDecoration: 'none' }}>contact@zenvika.com</a>
                  <br />
                  <a href="mailto:support@zenvika.com" style={{ color: 'inherit', textDecoration: 'none' }}>support@zenvika.com</a>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiClock size={16} style={{ color: 'var(--accent)' }} />
                <div>
                  <span>Mon - Fri</span>
                  <br />
                  <span>9:00 AM - 6:00 PM</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiMapPin size={16} style={{ color: 'var(--accent)' }} />
                <span>Ahmedabad, Gujarat, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Divider & Legal Info */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '30px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            &copy; {currentYear} Zenvika Technologies Pvt. Ltd. All rights reserved. Built with secure methodologies.
          </span>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <Link to="/privacy-policy" style={legalLinkStyle}>Privacy Policy</Link>
            <Link to="/terms-conditions" style={legalLinkStyle}>Terms & Conditions</Link>
            <Link to="/refund-policy" style={legalLinkStyle}>Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

const linkStyle = {
  textDecoration: 'none',
  color: 'var(--text-secondary)',
  fontSize: '0.9rem',
  transition: 'color 0.2s ease, transform 0.2s ease',
  display: 'inline-block',
};

const legalLinkStyle = {
  textDecoration: 'none',
  color: 'var(--text-muted)',
  fontSize: '0.8rem',
  transition: 'color 0.2s ease',
};
