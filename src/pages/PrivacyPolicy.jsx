import React from 'react';

export default function PrivacyPolicy() {
  const lastUpdated = 'June 14, 2026';

  return (
    <div style={{ padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '0.9rem' }}>
          Last Updated: {lastUpdated}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
          <section>
            <p>
              At Zenvika ("we," "our," or "us"), we are committed to protecting the privacy and security of your personal and business data. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you visit our website, interact with our services, or utilize our software platforms.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              1. Information We Collect
            </h2>
            <p style={{ marginBottom: '12px' }}>
              We collect information that you voluntarily provide to us when you fill out contact forms, request consultations, or subscribe to support SLAs. This includes:
            </p>
            <ul style={{ paddingLeft: '20px', marginBottom: '12px' }}>
              <li><strong>Contact Information:</strong> Full name, company name, business email, and phone number.</li>
              <li><strong>Project Details:</strong> Information regarding your software objectives, cloud setup, or security assessment requirements.</li>
            </ul>
            <p>
              We also automatically collect technical data when you browse our site, such as IP addresses, browser types, referral URLs, operating systems, and page views, to optimize performance and trace security threats.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              2. How We Use Your Information
            </h2>
            <p style={{ marginBottom: '12px' }}>
              Zenvika processes your information for legitimate business purposes, including:
            </p>
            <ul style={{ paddingLeft: '20px' }}>
              <li>Analyzing and scheduling consultation requests.</li>
              <li>Providing, maintaining, and developing custom software projects.</li>
              <li>Delivering cybersecurity reports, vulnerability assessments, and threat scans.</li>
              <li>Monitoring website security, tracing intrusion attempts, and preventing fraudulent transactions.</li>
              <li>Complying with legal duties and regulatory audits.</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              3. Data Security and Encryption
            </h2>
            <p>
              We utilize robust technical and organizational controls to safeguard customer information. All database communication uses Secure Socket Layer (SSL/TLS) encryption. Access to user records is restricted to authorized personnel who need the details to perform specific work. We perform routine scanning, code reviews, and penetration tests to isolate potential vulnerabilities.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              4. Sharing Your Information
            </h2>
            <p>
              Zenvika does not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our business (such as cloud database providers, CRM software, and payment processing gateways) under strict confidentiality agreements.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              5. GDPR, DPDP, and Data Privacy Rights
            </h2>
            <p style={{ marginBottom: '12px' }}>
              If you reside in India, the European Economic Area (EEA), or other jurisdictions with active data protection frameworks (such as the DPDP Act, GDPR, or CCPA), you are granted specific rights regarding your personal data, including:
            </p>
            <ul style={{ paddingLeft: '20px' }}>
              <li>The right to request access to and receive copies of your personal data.</li>
              <li>The right to request the correction or erasure of your records.</li>
              <li>The right to object to or restrict processing of your information.</li>
            </ul>
            <p style={{ marginTop: '12px' }}>
              To exercise these rights, please email us at <a href="mailto:privacy@zenvika.com" style={{ color: 'var(--accent)', textDecoration: 'none' }}>privacy@zenvika.com</a>.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              6. Changes to this Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to align with changes in our operational procedures or security standards. We encourage you to review this page periodically to remain informed about how we are protecting your data.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
