import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiShield, FiCpu, FiCloud, FiActivity, FiZap, FiTarget, FiMessageSquare, FiTrendingUp, FiLock, FiGlobe, FiHelpCircle } from 'react-icons/fi';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import ParticleBackground from '../components/UI/ParticleBackground';
import FAQ from '../components/FAQ';

const stats = [
  { value: '100+', label: 'Projects Delivered', desc: 'Secure software & cloud deployments.' },
  { value: '50+', label: 'Business Clients', desc: 'From scaling startups to enterprises.' },
  { value: '99.9%', label: 'Service Reliability', desc: 'High-availability infrastructure SLAs.' },
  { value: '24/7', label: 'Threat Monitoring', desc: 'Continuous operations center watch.' },
];

const homeServices = [
  {
    icon: <FiShield size={26} />,
    title: 'Cybersecurity Solutions',
    desc: 'Defense-in-depth security to protect your intellectual property, client details, and infrastructure.',
    bulletPoints: ['Security Assessments', 'Vulnerability Management', 'Risk Analysis', 'Security Consulting'],
    link: '/solutions/cybersecurity',
  },
  {
    icon: <FiCpu size={26} />,
    title: 'Software Development',
    desc: 'High-performance applications built using secure development lifecycles and modern frameworks.',
    bulletPoints: ['Web Applications', 'Mobile Applications', 'Enterprise Solutions', 'SaaS Platforms'],
    link: '/solutions/software',
  },
  {
    icon: <FiCloud size={26} />,
    title: 'Cloud Solutions',
    desc: 'Fully managed cloud infrastructure designed for high scaling, redundancy, and efficiency.',
    bulletPoints: ['AWS & Azure Support', 'Google Cloud Operations', 'Managed Infrastructure', 'Migration Planning'],
    link: '/solutions/cloud',
  },
  {
    icon: <FiZap size={26} />,
    title: 'AI & Automation',
    desc: 'Intelligent AI models and automated pipelines to supercharge business operational efficiency.',
    bulletPoints: ['AI Integrations', 'Workflow Automation', 'Data Intelligence', 'Process Optimization'],
    link: '/services',
  },
  {
    icon: <FiActivity size={26} />,
    title: 'DevOps Services',
    desc: 'Accelerated shipping schedules and streamlined reliability through automation and container systems.',
    bulletPoints: ['CI/CD Automations', 'Containerization (Docker)', 'Infrastructure as Code', 'Telemetry & Logs'],
    link: '/services',
  },
  {
    icon: <FiTarget size={26} />,
    title: 'IT Consulting',
    desc: 'Strategic technology plans designed to streamline operations and support business growth.',
    bulletPoints: ['Technology Strategy', 'Digital Transformation', 'Architecture Design', 'Audit Readiness'],
    link: '/services',
  },
];

const whyChooseUs = [
  {
    icon: <FiLock size={20} />,
    title: 'Security-First Approach',
    desc: 'Every line of code we write and server we configure passes rigorous security checks.',
  },
  {
    icon: <FiCheckCircle size={20} />,
    title: 'Industry Best Practices',
    desc: 'Compliance-oriented engineering adhering to SOC 2, ISO 27001, and OWASP recommendations.',
  },
  {
    icon: <FiTrendingUp size={20} />,
    title: 'Scalable Solutions',
    desc: 'Architectures engineered to handle massive spikes in user traffic and transactions smoothly.',
  },
  {
    icon: <FiGlobe size={20} />,
    title: 'Experienced Team',
    desc: 'Certified developers, cloud architects, and veteran security analysts at your disposal.',
  },
  {
    icon: <FiActivity size={20} />,
    title: 'Reliable 24/7 Support',
    desc: 'Active SLA-backed systems response to keep your operations functioning without disruption.',
  },
  {
    icon: <FiZap size={20} />,
    title: 'Modern Technologies',
    desc: 'Leveraging React, Node, AWS, Docker, and cutting-edge artificial intelligence.',
  },
];

const testimonials = [
  {
    quote: "Zenvika transformed our legacy setup into a robust cloud environment. Their cybersecurity assessment saved us from several critical vulnerabilities before our annual audit.",
    author: "Sarah Jenkins",
    role: "CTO, FinTech Global",
  },
  {
    quote: "The software engineering team at Zenvika delivered our enterprise SaaS platform ahead of schedule. The security code reviews they provided gave us total confidence in our launch.",
    author: "Michael Vance",
    role: "Founder, HealthVault Services",
  },
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } },
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          position: 'relative',
          minHeight: 'calc(100vh - 80px)',
          display: 'flex',
          alignItems: 'center',
          padding: '80px 0',
          overflow: 'hidden',
        }}
      >
        <div className="particle-container">
          <ParticleBackground />
        </div>
        <div className="glow-ambient" style={{ top: '10%', right: '10%' }}></div>
        <div className="glow-ambient" style={{ bottom: '10%', left: '5%', background: 'rgba(16, 185, 129, 0.15)' }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <motion.div variants={itemVariants}>
              <span className="cyber-badge">
                <FiShield /> Certified Security & Development Partner
              </span>
            </motion.div>
            
            <motion.h1
              variants={itemVariants}
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 800, letterSpacing: '-0.02em' }}
            >
              Secure. Build.<br />
              <span className="text-gradient">Transform.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              style={{ fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', color: 'var(--text-secondary)', maxContent: '600px' }}
            >
              Empowering enterprise businesses with top-tier Cybersecurity, Cloud Infrastructure, Custom Software Development, and AI-driven digital transformation.
            </motion.p>

            <motion.div
              variants={itemVariants}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '12px' }}
            >
              <Button to="/services" variant="primary" icon={<FiArrowRight />}>
                Get Started
              </Button>
              <Button to="/contact" variant="outline">
                Contact Us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section-small" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '30px',
            }}
          >
            {stats.map((stat, idx) => (
              <Card key={idx} delay={idx * 0.1} style={{ textAlign: 'center', padding: '24px' }}>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '8px' }}>
                  {stat.value}
                </h3>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)' }}>
                  {stat.label}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {stat.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Summary Section */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '60px',
              alignItems: 'center',
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="cyber-badge">Who We Are</span>
              <h2 style={{ fontSize: '2.2rem', marginBottom: '20px' }}>
                Securing Your Code. Optimizing Your Cloud. Scaling Your Future.
              </h2>
              <p style={{ marginBottom: '24px' }}>
                At Zenvika, we understand that building software is only half the battle. Preserving, maintaining, and defending that software from evolving cybersecurity threats is where true business continuity lies.
              </p>
              <p style={{ marginBottom: '32px' }}>
                We combine industry-leading software engineers with certified security vulnerability analysts to create a unified engineering group. From automated DevOps workflows to complete penetration tests, we secure every step of your digital transformation journey.
              </p>
              <Button to="/about" variant="secondary" icon={<FiArrowRight />}>
                Read More About Us
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-panel"
              style={{
                borderRadius: 'var(--border-radius-lg)',
                padding: '40px',
                border: '1px solid var(--border-color)',
                position: 'relative',
              }}
            >
              <div className="grid-overlay"></div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiLock style={{ color: 'var(--accent)' }} /> Security Capabilities
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none' }}>
                {[
                  'OWASP Top 10 Audits & Vulnerability Patching',
                  'Secure Cloud Deployments (AWS Well-Architected)',
                  '24/7 Security Operations Center (SOC) Support',
                  'CI/CD Security Tool Integrations',
                  'Enterprise Software Threat Modeling',
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                    <FiCheckCircle style={{ color: 'var(--success)', flexShrink: 0, marginTop: '3px' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="cyber-badge">Core Domains</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '10px' }}>Enterprise IT & Security Services</h2>
            <p style={{ maxWidth: '600px', margin: '16px auto 0', color: 'var(--text-secondary)' }}>
              Explore our structured solutions designed to help your enterprise build secure products and scale without technical bottlenecks.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '30px',
            }}
          >
            {homeServices.map((service, idx) => (
              <Card key={idx} delay={idx * 0.05} to={service.link}>
                <div
                  style={{
                    backgroundColor: 'var(--accent-light)',
                    color: 'var(--accent)',
                    width: '60px',
                    height: '60px',
                    borderRadius: 'var(--border-radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '24px',
                  }}
                >
                  {service.icon}
                </div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '14px' }}>{service.title}</h3>
                <p style={{ fontSize: '0.95rem', marginBottom: '20px', minHeight: '72px' }}>{service.desc}</p>
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                  <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {service.bulletPoints.map((point, index) => (
                      <li key={index} style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button to={service.link} variant="outline" className="btn-small" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                    View Solutions <FiArrowRight size={12} />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="cyber-badge cyber-badge-success">Operational Standards</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '10px' }}>Why Enterprises Trust Zenvika</h2>
            <p style={{ maxWidth: '600px', margin: '16px auto 0', color: 'var(--text-secondary)' }}>
              We leverage modern technology stacks, strict coding guidelines, and comprehensive telemetry to build and scale your tools safely.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '30px',
            }}
          >
            {whyChooseUs.map((item, idx) => (
              <Card key={idx} delay={idx * 0.05} glow={idx === 0}>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div
                    style={{
                      backgroundColor: 'var(--accent-light)',
                      color: 'var(--accent)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.9rem' }}>{item.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="cyber-badge">Client Success</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '10px' }}>What Our Partners Say</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
            }}
          >
            {testimonials.map((t, idx) => (
              <Card key={idx} delay={idx * 0.1}>
                <FiMessageSquare size={32} style={{ color: 'var(--accent)', marginBottom: '20px', opacity: 0.5 }} />
                <p style={{ fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '24px', lineHeight: '1.6' }}>
                  "{t.quote}"
                </p>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{t.author}</h4>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t.role}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="cyber-badge">FAQ</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '10px', marginBottom: '16px' }}>Frequently Asked Questions</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Clear answers regarding our development cycles, audits, and SLA guarantees.</p>
          </div>
          <FAQ />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section" style={{ overflow: 'hidden' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel"
            style={{
              borderRadius: 'var(--border-radius-lg)',
              padding: '60px 40px',
              border: '1px solid var(--border-color)',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div className="glow-ambient" style={{ top: '-10%', left: '30%', width: '300px', height: '300px' }}></div>
            <div style={{ position: 'relative', zIndex: 5, maxWidth: '600px', margin: '0 auto' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Ready to Secure and Scale Your Operations?</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1.1rem' }}>
                Schedule a complimentary 30-minute discovery call with our primary cybersecurity architect and senior systems designer.
              </p>
              <Button to="/contact" variant="primary" icon={<FiArrowRight />}>
                Get Consultation Now
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
