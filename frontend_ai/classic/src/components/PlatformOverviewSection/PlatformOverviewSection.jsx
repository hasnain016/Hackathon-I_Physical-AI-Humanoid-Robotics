import React from 'react';
import clsx from 'clsx';
import styles from './PlatformOverviewSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const keyPoints = [
  {
    id: 'comprehensive',
    title: 'Comprehensive Learning',
    description: 'Access to complete curriculum covering all aspects of AI and robotics from fundamentals to advanced topics.'
  },
  {
    id: 'hands-on',
    title: 'Hands-on Projects',
    description: 'Real-world projects and simulations to apply theoretical knowledge in practical scenarios.'
  },
  {
    id: 'expert-instruction',
    title: 'Expert Instruction',
    description: 'Learn from industry professionals and researchers with years of experience in AI and robotics.'
  },
  {
    id: 'cutting-edge',
    title: 'Cutting-Edge Technologies',
    description: 'Master the latest tools, frameworks, and methodologies used in modern robotics development.'
  }
];

function PlatformOverviewSection() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <section
      className={styles.platformOverview}
      aria-labelledby="platform-overview-headline"
    >
      <div className={styles.platformOverview__container}>
        <h2 id="platform-overview-headline" className={styles.platformOverview__headline}>
          The Complete AI & Robotics Learning Platform
        </h2>
        <p className={styles.platformOverview__description}>
          Our platform provides everything you need to become proficient in AI and robotics technologies.
          From foundational concepts to advanced implementations, we offer a structured learning path
          that takes you from beginner to expert.
        </p>

        <div className={styles.platformOverview__keyPoints} role="list">
          {keyPoints.map((point) => (
            <div
              key={point.id}
              className={styles.platformOverview__keyPoint}
              role="listitem"
            >
              <h3 className={styles.platformOverview__keyPointTitle}>{point.title}</h3>
              <p className={styles.platformOverview__keyPointDescription}>{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(PlatformOverviewSection);