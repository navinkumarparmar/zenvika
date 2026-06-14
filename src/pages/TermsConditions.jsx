import React from 'react';

export default function TermsConditions() {
  const lastUpdated = 'June 14, 2026';

  return (
    <div style={{ padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Terms & Conditions</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '0.9rem' }}>
          Last Updated: {lastUpdated}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
          <section>
            <p>
              Welcome to Zenvika. These Terms & Conditions ("Terms") govern your access to and use of our website, consulting engagements, software development projects, cloud configurations, and technical support services. By accessing our site or contracting our services, you agree to comply with and be bound by these Terms.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              1. Services Scope and Statement of Work (SOW)
            </h2>
            <p>
              Zenvika provides professional software engineering, DevOps setup, cloud migration, AI implementations, and cybersecurity audits. The specific milestones, project deliverables, fees, and timelines for any engagement will be defined in a mutually executed Statement of Work (SOW). Any amendments to the scope must be agreed upon in writing by both parties.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              2. Intellectual Property (IP) Transfer
            </h2>
            <p>
              Unless otherwise specified in a custom Statement of Work, all intellectual property rights in custom code, database structures, and software assets developed specifically for a client by Zenvika will transfer to the client upon receipt of full and final payment. Zenvika retains ownership of its pre-existing library tools, boilerplate modules, security scanning scripts, and general methodologies.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              3. Client Responsibilities
            </h2>
            <p>
              To ensure timely milestones delivery, the client agrees to provide necessary server access, API keys, logo assets, copy material, and timely feedback. Zenvika is not responsible for project delays caused by a client's failure to supply these resources or verify milestones within the timelines agreed upon in the SOW.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              4. Warranties and Limitation of Liability
            </h2>
            <p style={{ marginBottom: '12px' }}>
              Zenvika warrants that its software development, cloud configurations, and security audits will be performed in a professional manner by qualified engineers in accordance with modern industry standards.
            </p>
            <p>
              <strong>LIMITATION OF LIABILITY:</strong> To the maximum extent permitted by law, Zenvika will not be liable for any indirect, incidental, special, or consequential damages, including loss of profits, data breaches, server downtime, or cyber intrusions, arising out of the use of our code or services, except where caused by Zenvika's gross negligence. In no event will our total liability exceed the fees paid by the client for the specific service giving rise to the claim.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              5. Confidentiality
            </h2>
            <p>
              Both parties agree to treat all business plans, database credentials, server layouts, code repositories, and financial data received from the other party as highly confidential. These details will not be disclosed to any third party without prior written consent, except as required by law.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              6. Governing Law and Dispute Resolution
            </h2>
            <p>
              These Terms and any contracts arising from them are governed by and construed in accordance with the laws of the State of California, USA, without regard to conflict of law principles. Any dispute arising under these Terms shall be resolved through binding arbitration in Santa Clara County, California.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
