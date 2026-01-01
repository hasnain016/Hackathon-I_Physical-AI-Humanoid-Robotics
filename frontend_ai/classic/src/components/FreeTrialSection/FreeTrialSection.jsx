import React from 'react';
import clsx from 'clsx';
import styles from './FreeTrialSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';

function FreeTrialSection() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <section className={styles.freeTrial} role="complementary" aria-labelledby="free-trial-headline">
      <div className={styles.freeTrial__container}>
        <div className={styles.freeTrial__content}>
          <h2 id="free-trial-headline" className={styles.freeTrial__headline}>
            Start Learning Today
          </h2>
          <p className={styles.freeTrial__subtitle}>
            Get instant access to our complete learning platform with a 7-day free trial.
            No credit card required.
          </p>

          <div className={styles.featuresList}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>✓</div>
              <span className={styles.featureText}>Full access to all courses</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>✓</div>
              <span className={styles.featureText}>Interactive coding environment</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>✓</div>
              <span className={styles.featureText}>Community support</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>✓</div>
              <span className={styles.featureText}>Certificate upon completion</span>
            </div>
          </div>

          <div className={styles.ctaContainer}>
            <Link
              to="/docs/intro"
              className={styles.primaryCta}
              role="button"
              aria-label="Start your free trial and access all courses"
            >
              Start Free Trial
            </Link>
            <Link
              to="/about"
              className={styles.secondaryCta}
              role="button"
              aria-label="Learn more about our platform"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className={styles.freeTrial__illustration} aria-hidden="true">
          <div className={styles.trialIllustration}>
            <div className={styles.screenMockup}>
              <div className={styles.screenHeader}>
                <div className={styles.screenDots}>
                  <div className={styles.dot} style={{ backgroundColor: '#ff5f56' }}></div>
                  <div className={styles.dot} style={{ backgroundColor: '#febc2e' }}></div>
                  <div className={styles.dot} style={{ backgroundColor: '#28c840' }}></div>
                </div>
              </div>
              <div className={styles.screenContent}>
                <div className={styles.codeBlock}>
                  <div className={styles.codeLine}>
                    <span className={styles.codeKeyword}>const</span> robot = <span className={styles.codeFunction}>new</span> <span className={styles.codeClass}>Robot</span>();
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.codeFunction}>robot</span>.<span className={styles.codeMethod}>moveTo</span>(<span className={styles.codeString}>"target_location"</span>);
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.codeFunction}>robot</span>.<span className={styles.codeMethod}>execute</span>();
                  </div>
                </div>
                <div className={styles.previewText}>Interactive Robotics Playground</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(FreeTrialSection);