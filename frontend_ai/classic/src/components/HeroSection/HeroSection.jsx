import React from 'react';
import clsx from 'clsx';
import styles from './HeroSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';
import SimpleRobotIllustration from './SimpleRobotIllustration';

function HeroSection() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <section className={styles.hero} role="banner" aria-label="Hero section for AI & Robotics Education Platform">
      <div className={styles.hero__container}>
        <div className={styles.hero__content}>
          <h1 className={styles.hero__headline} id="hero-headline">
            AI & Robotics Education Platform
          </h1>
          <p className={styles.hero__subtitle} id="hero-subtitle" aria-labelledby="hero-headline">
            Learn cutting-edge AI and robotics technologies with hands-on projects and expert guidance.
            Master ROS 2, Digital Twins, Humanoid Robotics, AI Agents, and Simulation.
          </p>
          <Link
            to="/docs/intro"
            className={styles.hero__cta}
            aria-labelledby="hero-headline hero-subtitle"
            role="button"
          >
            Get Started
          </Link>
        </div>
        <div className={styles.hero__illustration} aria-hidden="true">
          <SimpleRobotIllustration />
        </div>
      </div>
    </section>
  );
}

export default React.memo(HeroSection);