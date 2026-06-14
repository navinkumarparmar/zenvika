import React from 'react';
import { FiCode, FiSmartphone, FiDatabase, FiGrid, FiShare2, FiCheckCircle } from 'react-icons/fi';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const devFeatures = [
  {
    icon: <FiCode size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Web Development',
    desc: 'Responsive web portals and single-page apps (SPAs) optimized for high loading speed, search accessibility, and interactive responsiveness using React, Next.js, and Node.',
  },
  {
    icon: <FiSmartphone size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Mobile Development',
    desc: 'Performant native and hybrid mobile applications built for iOS and Android devices, focusing on sleek UX and offline availability.',
  },
  {
    icon: <FiDatabase size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Enterprise Software',
    desc: 'Custom workflows, customer relationship managers (CRM), enterprise resource planning (ERP) databases, and middleware systems built to align with complex organizational needs.',
  },
  {
    icon: <FiGrid size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Custom SaaS Platforms',
    desc: 'End-to-end multi-tenant subscription software engineering. We build subscription layers (Stripe integration), user permission systems, dashboards, and scalable database schemas.',
  },
  {
    icon: <FiShare2 size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Secure API Development',
    desc: 'Fast REST and GraphQL APIs. We implement rate limiting, OAuth 2 token validation, CORS protections, and structured request validation.',
  },
];

export default function SoftwareDev() {
  return (
    <div>
      {/* Banner / Header */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
        <div className="glow-ambient" style={{ top: '10%', right: '5%', background: 'rgba(59, 130, 246, 0.2)' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          <span className="cyber-badge">Engineering & Build</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '16px' }}>Software Development</h1>
          <p style={{ maxWidth: '600px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            We engineer secure, performant, and clean-coded software products aligned with modern industry benchmarks.
          </p>
        </div>
      </section>

      {/* Development Details */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginBottom: '60px' }}>
            {devFeatures.map((feat, idx) => (
              <Card key={idx} delay={idx * 0.1}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--accent-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px'
                }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{feat.title}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{feat.desc}</p>
              </Card>
            ))}
          </div>

          {/* Secure SDLC details */}
          <div className="glass-panel" style={{ borderRadius: 'var(--border-radius-md)', padding: '40px', border: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <span className="cyber-badge">Development Standards</span>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '16px', marginTop: '8px' }}>Security Integrated SDLC</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Unlike general development agencies, Zenvika integrates code analysis tools directly into our development lifecycle. We scan dependencies, check for SQL injection points, test cross-site scripting vulnerabilities, and perform peer reviews on all major features prior to launching.
              </p>
            </div>
            <div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'Strict linting rules and static code analyzers',
                  'Coverage-backed unit and integration tests',
                  'Secure secrets management (no hardcoded credentials)',
                  'OWASP testing compliance verified on release candidates',
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                    <FiCheckCircle style={{ color: 'var(--success)', flexShrink: 0, marginTop: '3px' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action banner */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Have a Project Idea?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
            Consult with our engineering team to draft a custom architectural blueprint and scope proposal for your application.
          </p>
          <Button to="/contact" variant="primary">Discuss Your Project</Button>
        </div>
      </section>
    </div>
  );
}
