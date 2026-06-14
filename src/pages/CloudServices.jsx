import React from 'react';
import { FiCloudLightning, FiSettings, FiGrid, FiLock, FiDollarSign, FiCheckCircle } from 'react-icons/fi';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const cloudFeatures = [
  {
    icon: <FiCloudLightning size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Cloud Migration',
    desc: 'Transition legacy servers to modern cloud solutions with zero disruption. We plan, test, and execute secure migrations to AWS, Azure, and Google Cloud.',
  },
  {
    icon: <FiSettings size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Cloud Infrastructure Design',
    desc: 'Automate your environment. We write Infrastructure as Code (IaC) using Terraform, provision auto-scaling groups, and orchestrate containerized apps using Kubernetes.',
  },
  {
    icon: <FiGrid size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Managed Cloud Services',
    desc: 'Delegate system admin tasks. Zenvika manages database replication, backup schedules, server upgrades, and log aggregations so your developers can focus on writing code.',
  },
  {
    icon: <FiLock size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Cloud Security Hardening',
    desc: 'Shield your servers. We configure VPC security groups, isolate databases, set strict IAM permissions, and encrypt static/dynamic files to block attack vectors.',
  },
  {
    icon: <FiDollarSign size={24} style={{ color: 'var(--accent)' }} />,
    title: 'Cost Optimization',
    desc: 'Stop wasting cloud budget. We analyze server sizing, remove unutilized resources, configure smart auto-scaling, and utilize spot/reserved instances to decrease bills.',
  },
];

export default function CloudServices() {
  return (
    <div>
      {/* Banner / Header */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
        <div className="glow-ambient" style={{ top: '5%', left: '5%', background: 'rgba(16, 185, 129, 0.15)' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          <span className="cyber-badge">Infrastructure & Scale</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '16px' }}>Cloud Solutions</h1>
          <p style={{ maxWidth: '600px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            Build highly available, securely zoned, and cost-efficient cloud systems using industry-best DevOps principles.
          </p>
        </div>
      </section>

      {/* Cloud Service Details */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginBottom: '60px' }}>
            {cloudFeatures.map((feat, idx) => (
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

          {/* DevOps & Containers callout */}
          <div className="glass-panel" style={{ borderRadius: 'var(--border-radius-md)', padding: '40px', border: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <span className="cyber-badge">Infrastructure Automation</span>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '16px', marginTop: '8px' }}>Empower Your Shipping Speed with CI/CD</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Manual deployments are prone to errors and create security risks. We build automated GitOps delivery pipelines that build, test, and launch your codebase directly to production, utilizing Docker containerization for uniform environments.
              </p>
            </div>
            <div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'Automated static security analysis on code commits',
                  'Zero-downtime rolling updates and green/blue routing',
                  'Consolidated application and server logs dashboards',
                  'Environment parity from local sandbox to live system',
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
          <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Ready to Optimize Your Infrastructure?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
            Get a complimentary analysis of your current AWS/Azure configurations, cost breakdowns, and security groups.
          </p>
          <Button to="/contact" variant="primary">Request Cloud Consultation</Button>
        </div>
      </section>
    </div>
  );
}
