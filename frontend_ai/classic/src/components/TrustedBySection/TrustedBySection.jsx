import React from 'react';
import clsx from 'clsx';
import styles from './TrustedBySection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

// Placeholder logo components
function PlaceholderLogo({ name }) {
  return (
    <div
      className={styles.trustedBy__logo}
      style={{
        width: '80px',
        height: '40px',
        backgroundColor: 'rgba(255, 255, 255, 0.92)', /* Semi-transparent white to match theme */
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '8px', /* Match the new design */
        color: '#2c184b', /* Deep purple for contrast */
        fontSize: '0.75rem',
        fontWeight: 'bold',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', /* Subtle shadow */
        backdropFilter: 'blur(10px)', /* Glass-like effect */
      }}
      aria-label={`${name} logo`}
    >
      {name}
    </div>
  );
}

function TrustedBySection() {
  const { siteConfig } = useDocusaurusContext();

  // Placeholder logos for partners/clients
  const logos = [
    { id: 'university', name: 'University' },
    { id: 'company1', name: 'Company 1' },
    { id: 'research', name: 'Research Inst.' },
    { id: 'company2', name: 'Company 2' },
    { id: 'startup', name: 'Startup' },
  ];

  return (
    <section
      className={styles.trustedBy}
      aria-labelledby="trusted-by-headline"
    >
      <div className={styles.trustedBy__container}>
        <div className={styles.trustedBy__header}>
          <h2 id="trusted-by-headline" className={styles.trustedBy__headline}>Trusted by</h2>
        </div>
        <div className={styles.trustedBy__logos} role="list">
          {logos.map((logo) => (
            <div key={logo.id} role="listitem">
              <PlaceholderLogo name={logo.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(TrustedBySection);