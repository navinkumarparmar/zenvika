import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiShield, FiCpu, FiCloud, FiActivity, FiZap, FiTarget } from 'react-icons/fi';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const pillars = [
  {
    icon: <FiShield size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Zero-Trust Architecture',
    desc: 'We design infrastructures and compile code under the assumption that threats exist everywhere. This proactive posture limits attack surfaces.',
  },
  {
    icon: <FiCpu size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Modern Software Practices',
    desc: 'Using clean coding guidelines, extensive automated integration tests, and containerized deployments to ensure predictability.',
  },
  {
    icon: <FiCloud size={24} style={{ color: 'var(--accent)' }} />,
    title: 'High-Availability Cloud',
    desc: 'Implementing multi-zone routing, database replication, and automated scaling groups to support heavy load traffic without outages.',
  },
];

export default function About() {
  return (
    <div>
      {/* Banner / Header */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
        <div className="glow-ambient" style={{ top: '10%', right: '10%' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          <span className="cyber-badge">Our Story</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '16px' }}>About Zenvika</h1>
          <p style={{ maxWidth: '600px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            We bridge the gap between custom software development and cybersecurity to deliver secure, enterprise-ready digital systems.
          </p>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Who We Are</h2>
              <p style={{ marginBottom: '20px' }}>
                Zenvika is a professional IT Services, Software Development, Cloud Solutions, Cybersecurity, and AI Solutions company. Founded by a team of systems developers and security vulnerability analysts, our mission is to build digital products that are inherently secure, highly performant, and resilient.
              </p>
              <p style={{ marginBottom: '20px' }}>
                We believe that software should be engineered to withstand modern vulnerability risks. Many development agencies treat security as an afterthought or a final checklist item; at Zenvika, we write code under strict security guidelines from day one.
              </p>
              <p>
                Our clients range from early-stage startups needing rapid, compliant product delivery, to mature enterprises looking to upgrade their cloud architecture or patch vulnerabilities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-panel"
              style={{ borderRadius: 'var(--border-radius-md)', padding: '40px', border: '1px solid var(--border-color)' }}
            >
              <h3 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Our Mission</h3>
              <p style={{ color: 'var(--text-primary)', fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '24px', lineHeight: '1.6' }}>
                "To empower businesses worldwide by providing state-of-the-art software systems that are securely engineered, cost-optimized, and structurally resilient."
              </p>
              <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '16px', fontWeight: 700 }}>Core Expertise</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheckCircle style={{ color: 'var(--success)' }} /> Cybersecurity</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheckCircle style={{ color: 'var(--success)' }} /> Software Dev</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheckCircle style={{ color: 'var(--success)' }} /> Cloud Support</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheckCircle style={{ color: 'var(--success)' }} /> DevOps & CI/CD</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheckCircle style={{ color: 'var(--success)' }} /> AI Automations</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheckCircle style={{ color: 'var(--success)' }} /> IT Consulting</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Engineering Pillars */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="cyber-badge">Core Pillars</span>
            <h2 style={{ fontSize: '2.2rem', marginTop: '10px' }}>How We Operate</h2>
            <p style={{ maxWidth: '600px', margin: '16px auto 0', color: 'var(--text-secondary)' }}>
              Our engineering standards dictate our daily outputs, assuring clients that their code and data remain safe.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            {pillars.map((pillar, idx) => (
              <Card key={idx} delay={idx * 0.1}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--accent-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px'
                }}>
                  {pillar.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{pillar.title}</h3>
                <p style={{ fontSize: '0.95rem' }}>{pillar.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="glass-panel" style={{ borderRadius: 'var(--border-radius-lg)', padding: '50px 40px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Ready to partner with Zenvika?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
              Contact our solutions team to discuss details regarding software features, cloud migration, or security audits.
            </p>
            <Button to="/contact" variant="primary">Schedule Consultation</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
