import React from 'react';
import { FiShield, FiCpu, FiCloud, FiActivity, FiZap, FiTarget, FiCheck } from 'react-icons/fi';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const fullServices = [
  {
    icon: <FiShield size={28} />,
    title: 'Cybersecurity Services',
    desc: 'Defense-in-depth methodologies tailored to protect critical business systems, client records, and databases from vulnerabilities and leaks.',
    bullets: [
      'Security Assessments (Penetration testing and code review)',
      'Vulnerability Management (Continuous scanning and reporting)',
      'Risk Analysis & Vulnerability Assessments',
      'Security Consulting (ISO 27001, SOC 2, HIPAA, GDPR ready)',
    ],
    path: '/solutions/cybersecurity',
  },
  {
    icon: <FiCpu size={28} />,
    title: 'Software Development',
    desc: 'Bespoke software platforms constructed using stable frameworks and secure development lifecycles (SDLC).',
    bullets: [
      'Web Applications (Modern single-page applications and portals)',
      'Mobile Applications (Native iOS, Android, and cross-platform)',
      'Enterprise Software Systems (CRM, ERP, and API integrations)',
      'SaaS Platforms (High-scalability architecture for startups)',
    ],
    path: '/solutions/software',
  },
  {
    icon: <FiCloud size={28} />,
    title: 'Cloud Solutions',
    desc: 'Designing, migrating, and supporting multi-zone, high-availability cloud infrastructure.',
    bullets: [
      'AWS cloud infrastructure implementation & management',
      'Azure systems deployment & Active Directory scaling',
      'Google Cloud platform operations & BigQuery analytics',
      'Infrastructure Management (Kubernetes orchestration, serverless)',
    ],
    path: '/solutions/cloud',
  },
  {
    icon: <FiZap size={28} />,
    title: 'AI & Automation',
    desc: 'Integrating cognitive model APIs and automated logic to reduce internal overhead and increase speed.',
    bullets: [
      'AI Integrations (OpenAI GPT, custom LLM fine-tuning)',
      'Workflow Automation (Zapier, custom workers, RPA processes)',
      'Data Intelligence (Automated pipelines, ETL, PowerBI support)',
      'Business Process Optimization (Legacy conversion to smart databases)',
    ],
    path: '/contact',
  },
  {
    icon: <FiActivity size={28} />,
    title: 'DevOps Services',
    desc: 'Accelerating product delivery times while increasing infrastructure scaling safety.',
    bullets: [
      'CI/CD Pipeline Setup (GitHub Actions, GitLab CI, Jenkins)',
      'Containerization (Docker and Kubernetes setups)',
      'Infrastructure as Code (Terraform, CloudFormation, Ansible)',
      'Monitoring & Logging (Datadog, Prometheus, ELK stack)',
    ],
    path: '/contact',
  },
  {
    icon: <FiTarget size={28} />,
    title: 'IT Consulting',
    desc: 'Expert strategic technology advice to align system structure with operational and financial targets.',
    bullets: [
      'Technology Roadmap & Strategy Planning',
      'Digital Transformation & Software Modernization',
      'High-Level Software Architecture Design',
      'Process & SLA Optimization Assessments',
    ],
    path: '/contact',
  },
];

export default function Services() {
  return (
    <div>
      {/* Header Banner */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
        <div className="glow-ambient" style={{ bottom: '5%', left: '10%' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          <span className="cyber-badge">Core Competency</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '16px' }}>Our Services</h1>
          <p style={{ maxWidth: '600px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            We provide full-spectrum engineering, deployment, automation, and cybersecurity auditing services to help business clients succeed in modern digital environments.
          </p>
        </div>
      </section>

      {/* Services List Grid */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
            {fullServices.map((service, idx) => (
              <Card key={idx} delay={idx * 0.05} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--accent-light)',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '24px'
                  }}>
                    {service.icon}
                  </div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>{service.title}</h3>
                  <p style={{ fontSize: '0.95rem', marginBottom: '24px', color: 'var(--text-secondary)' }}>
                    {service.desc}
                  </p>
                  
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                    {service.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <FiCheck size={16} style={{ color: 'var(--success)', flexShrink: 0, marginTop: '2px' }} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
                  <Button to={service.path} variant="outline" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
                    Learn More
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Need a Custom Technical Implementation?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
              We build custom integrations, API systems, CI/CD automated configurations, and SOC compliance systems tailored to your specific tools.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <Button to="/contact" variant="primary">Talk to an Engineer</Button>
              <Button to="/about" variant="secondary">Learn About Our Methods</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
