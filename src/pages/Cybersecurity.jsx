import React from 'react';
import { FiShield, FiAlertTriangle, FiEye, FiFolderPlus, FiFileText, FiCheckCircle } from 'react-icons/fi';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const securityFeatures = [
  {
    icon: <FiShield size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Security Consulting',
    desc: 'Bespoke strategic guidance. We evaluate your network design, verify user access permissions, analyze cloud layouts, and establish security guidelines aligned with operational targets.',
  },
  {
    icon: <FiAlertTriangle size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Vulnerability Assessment',
    desc: 'Thorough penetration testing (black-box/white-box) and static/dynamic source code security reviews (SAST/DAST) to find and fix weak points before they are exploited.',
  },
  {
    icon: <FiEye size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Security Monitoring & SOC',
    desc: 'Continuous threat intelligence and monitoring. We configure log analysis dashboards, setup intrusion alarms, and manage event response to isolate malicious traffic.',
  },
  {
    icon: <FiFolderPlus size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Risk Management',
    desc: 'Detailed analysis of third-party dependencies, supply chain vulnerabilities, insider risks, and data recovery configurations to minimize potential operational disruption.',
  },
  {
    icon: <FiFileText size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Compliance Support',
    desc: 'Accelerate your compliance audits. We establish access controls, configure audit trail logs, and compose standard operating docs required to pass SOC 2 Type II, ISO 27001, and HIPAA.',
  },
];

export default function Cybersecurity() {
  return (
    <div>
      {/* Banner / Header */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
        <div className="glow-ambient" style={{ top: '10%', right: '15%', background: 'rgba(59, 130, 246, 0.2)' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          <span className="cyber-badge cyber-badge-success">Enterprise Security</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '16px' }}>Cybersecurity Solutions</h1>
          <p style={{ maxWidth: '600px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            We implement comprehensive defensive controls, network intelligence, and audits to safeguard your business data.
          </p>
        </div>
      </section>

      {/* Solutions Details grid */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginBottom: '60px' }}>
            {securityFeatures.map((feat, idx) => (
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

          {/* Special Compliance Callout Section */}
          <div className="glass-panel" style={{ borderRadius: 'var(--border-radius-md)', padding: '40px', border: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <span className="cyber-badge">Audit Preparation</span>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '16px', marginTop: '8px' }}>Prepare for SOC 2 & ISO 27001 Audits</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Passing compliance audits is essential to secure enterprise clients and payment processor agreements. Zenvika works closely with your engineering team to install system instrumentation, encrypt customer data, restrict server access, and formulate disaster recovery schedules.
              </p>
            </div>
            <div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'Automated security logging and tracking pipelines',
                  'Encrypted databases and tokenized communication layers',
                  'Structured security policy guides and onboarding documents',
                  'Internal vulnerability scanning and audit readiness validation',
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
          <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Request a Cybersecurity Vulnerability Assessment</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
            Get a comprehensive vulnerabilities report covering server misconfigurations, outdated libraries, and logic errors in your code.
          </p>
          <Button to="/contact" variant="primary">Schedule Vulnerability Scan</Button>
        </div>
      </section>
    </div>
  );
}
