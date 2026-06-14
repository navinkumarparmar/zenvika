import React from 'react';

export default function RefundPolicy() {
  const lastUpdated = 'June 14, 2026';

  return (
    <div style={{ padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Refund Policy</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '0.9rem' }}>
          Last Updated: {lastUpdated}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
          <section>
            <p>
              At Zenvika, we strive to deliver high-quality cybersecurity audits, cloud configurations, and custom software systems. Because our services are labor-intensive, digital, and custom-designed for each client, we have established the following Refund Policy to clarify financial transactions and cancellation parameters.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              1. Custom Software Development Milestones
            </h2>
            <p>
              Custom software development projects are divided into distinct stages and milestones as specified in the client's Statement of Work (SOW).
            </p>
            <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
              <li><strong>Pre-commencement:</strong> Upfront deposits are 100% refundable if the client requests cancellation in writing before Zenvika engineers start scoping, wireframing, or writing code.</li>
              <li><strong>In-progress:</strong> Once work on a specific milestone has commenced, the corresponding payment for that milestone is non-refundable.</li>
              <li><strong>Approved Milestones:</strong> Once a milestone is completed, demonstrated to the client, and approved, the milestone payment is fully non-refundable.</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              2. Cybersecurity Audits and Penetration Tests
            </h2>
            <p>
              Due to the immediate utilization of specialized security testing tools, licensing, and vulnerability scanning servers, fees paid for cybersecurity assessments, penetration tests, and vulnerability scans are non-refundable once the threat assessment scan or system audit has been launched.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              3. Support SLAs and Cloud Subscriptions
            </h2>
            <p>
              Technical support and server monitoring agreements (SLAs) are billed on a monthly, quarterly, or annual recurring basis.
            </p>
            <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
              <li>Clients can cancel recurring support subscriptions at any time by giving 30 days written notice to <a href="mailto:billing@zenvika.com" style={{ color: 'var(--accent)', textDecoration: 'none' }}>billing@zenvika.com</a>.</li>
              <li>No refunds will be granted for partial months of service.</li>
              <li>Annual prepayments are eligible for a prorated refund for any fully unused calendar months remaining on the contract, minus any standard non-discounted months utilized.</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              4. Strategic Consulting and Training
            </h2>
            <p>
              Fees paid for strategic consulting calls, IT architecture design sessions, and developer training workshops are non-refundable once the sessions have occurred. Cancelled sessions rescheduled with at least 48 hours notice will not incur penalty fees.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              5. Refund Request Process
            </h2>
            <p>
              To submit a refund request or discuss billing issues, please email <a href="mailto:billing@zenvika.com" style={{ color: 'var(--accent)', textDecoration: 'none' }}>billing@zenvika.com</a> with your company name, invoice number, and detailed explanation. Our billing group will review your request and get back to you within 3 business days.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
