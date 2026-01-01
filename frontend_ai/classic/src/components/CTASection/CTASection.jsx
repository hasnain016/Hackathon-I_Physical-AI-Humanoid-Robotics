import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import styles from './CTASection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';

function CTASection() {
  const { siteConfig } = useDocusaurusContext();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <section
      className={styles.cta}
      aria-labelledby="cta-headline"
    >
      <div className={styles.cta__container}>
        <h2 id="cta-headline" className={styles.cta__headline}>Ready to Start Your AI & Robotics Journey?</h2>
        <p className={styles.cta__subtext}>
          Join thousands of students and professionals mastering the future of technology.
        </p>
        <div>
          <Link
            to="/docs/intro"
            className={styles.cta__button}
            role="button"
            aria-describedby="cta-headline cta-subtext"
          >
            Get Started Now
          </Link>
        </div>
      </div>

      {/* Back to top button */}
      {showBackToTop && (
        <button
          className={styles.backToTop}
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          ↑
        </button>
      )}
    </section>
  );
}

export default React.memo(CTASection);