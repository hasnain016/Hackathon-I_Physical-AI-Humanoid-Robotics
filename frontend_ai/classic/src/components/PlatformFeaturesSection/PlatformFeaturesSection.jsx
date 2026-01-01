import React from 'react';
import clsx from 'clsx';
import styles from './PlatformFeaturesSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const PlatformFeatures = [
  {
    id: 'hands-on-learning',
    title: 'Hands-On Learning',
    description: 'Practical exercises and real-world projects that let you apply AI and robotics concepts immediately.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className={styles.featureIcon}>
        <rect x="10" y="20" width="80" height="60" rx="5" fill="none" stroke="currentColor" strokeWidth="5" />
        <path fill="currentColor" d="M25,35 L45,35 L45,55 L25,55 Z M55,35 L75,35 L75,45 L55,45 Z M35,60 L65,60 L65,70 L35,70 Z" />
      </svg>
    ),
  },
  {
    id: 'expert-instructors',
    title: 'Expert Instructors',
    description: 'Learn from industry professionals and researchers with years of experience in AI and robotics.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className={styles.featureIcon}>
        <circle cx="50" cy="30" r="15" fill="currentColor" />
        <path fill="currentColor" d="M30,55 L70,55 L70,85 L30,85 Z M40,65 L60,65 L60,75 L40,75 Z" />
        <path fill="white" d="M42,30 L48,25 L58,35 L52,40 Z" />
      </svg>
    ),
  },
  {
    id: 'cutting-edge-curriculum',
    title: 'Cutting-Edge Curriculum',
    description: 'Stay updated with the latest developments in AI, robotics, and humanoid technologies.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className={styles.featureIcon}>
        <path fill="currentColor" d="M20,20 L80,20 L80,30 L30,30 L30,80 L20,80 Z M45,45 L75,45 L75,55 L45,55 Z M45,65 L65,65 L65,75 L45,75 Z" />
        <circle cx="70" cy="35" r="5" fill="white" />
      </svg>
    ),
  },
  {
    id: 'community-support',
    title: 'Community Support',
    description: 'Join a vibrant community of learners, developers, and robotics enthusiasts.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className={styles.featureIcon}>
        <circle cx="25" cy="35" r="12" fill="currentColor" />
        <circle cx="75" cy="35" r="12" fill="currentColor" />
        <circle cx="50" cy="70" r="12" fill="currentColor" />
        <path fill="none" stroke="currentColor" strokeWidth="3" d="M37,35 L63,35 M50,58 L50,70 M40,47 C45,52 55,52 60,47" />
      </svg>
    ),
  },
];

function FeatureCard({ feature }) {
  return (
    <div className={styles.featureCard} role="listitem">
      <div className={styles.featureIconContainer} aria-hidden="true">
        {feature.icon}
      </div>
      <h3 className={styles.featureTitle}>{feature.title}</h3>
      <p className={styles.featureDescription}>{feature.description}</p>
    </div>
  );
}

function PlatformFeaturesSection() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <section
      className={styles.platformFeatures}
      aria-labelledby="platform-features-headline"
    >
      <div className={styles.platformFeatures__container}>
        <div className={styles.platformFeatures__header}>
          <h2 id="platform-features-headline" className={styles.platformFeatures__headline}>Why Choose Our Platform</h2>
          <p className={styles.platformFeatures__subtitle}>
            Experience the difference with our comprehensive and practical approach to AI and robotics education
          </p>
        </div>
        <div className={styles.platformFeatures__grid} role="list">
          {PlatformFeatures.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(PlatformFeaturesSection);