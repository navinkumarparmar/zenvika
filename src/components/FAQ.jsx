import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const faqItems = [
  {
    question: 'What cybersecurity services does Zenvika offer?',
    answer: 'Zenvika provides end-to-end security compliance, security assessments, vulnerability management, threat intelligence, and risk mitigation strategies. We perform penetration testing and continuous vulnerability scanning to guard your enterprise against rising threats.',
  },
  {
    question: 'How do you approach custom Software Development?',
    answer: 'We employ modern methodologies (Agile) and secure coding principles (OWASP standards) from day one. Our full-stack web applications, mobile apps, and enterprise SaaS systems are engineered with high performance, scalability, and airtight security integrated into the CI/CD pipeline.',
  },
  {
    question: 'Can Zenvika help with Cloud Migrations (AWS/Azure/GCP)?',
    answer: 'Yes. We specialize in planning, architecting, and executing zero-downtime cloud migrations. Our DevOps engineers handle infrastructure automation, cloud security hardening, and ongoing cost optimization to ensure maximum infrastructure efficiency.',
  },
  {
    question: 'Do you support compliance frameworks like SOC 2, HIPAA, and GDPR?',
    answer: 'Absolutely. We help business clients prepare for compliance audits by implementing the necessary technical controls, security logging, identity management, encryption, and policy documentation required for GDPR, HIPAA, SOC 2, and ISO 27001.',
  },
  {
    question: 'How does the initial consultation process work?',
    answer: 'We start with a thorough analysis of your current digital setup, software goals, or security vulnerability. Our experts will outline recommendations, architecture designs, and a transparent implementation scope, allowing your team to assess costs and timeline expectations prior to onboarding.',
  },
  {
    question: 'What is your support SLA and response guarantee?',
    answer: 'We provide 24/7 dedicated security monitoring and tech support for cloud operations. Depending on the service level agreement (SLA) selected, response times can range from 15 minutes for critical security threats to 2 hours for standard technical queries.',
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-section" style={{ maxWidth: '800px', margin: '0 auto' }}>
      {faqItems.map((item, index) => {
        const isOpen = activeIndex === index;
        return (
          <div
            key={index}
            style={{
              marginBottom: '16px',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '16px',
            }}
          >
            <button
              onClick={() => toggleIndex(index)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'none',
                border: 'none',
                padding: '12px 8px',
                cursor: 'pointer',
                textAlign: 'left',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-heading)',
                fontSize: '1.1rem',
                fontWeight: '600',
              }}
            >
              <span>{item.question}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ display: 'inline-flex', color: 'var(--accent)' }}
              >
                <FiChevronDown size={22} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  style={{ overflow: 'hidden' }}
                >
                  <p style={{ padding: '8px', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
