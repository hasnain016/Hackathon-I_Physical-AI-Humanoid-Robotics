import React from 'react';
import clsx from 'clsx';
import styles from './FeatureCardsSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { Ros2Icon, DigitalTwinsIcon, HumanoidIcon, AiAgentsIcon, SimulationIcon } from './Icons';

const FeatureList = [
  {
    title: 'ROS 2 Integration',
    icon: Ros2Icon,
    description: (
      <>
        Learn modern robotics with ROS 2 frameworks. Master communication protocols,
        message passing, and distributed systems for robotic applications.
      </>
    ),
  },
  {
    title: 'Digital Twins',
    icon: DigitalTwinsIcon,
    description: (
      <>
        Create virtual replicas of robotic systems. Simulate, test, and optimize
        robot behaviors in digital environments before real-world deployment.
      </>
    ),
  },
  {
    title: 'Humanoid Robotics',
    icon: HumanoidIcon,
    description: (
      <>
        Build and program advanced humanoid robots. Understand kinematics,
        locomotion, and human-robot interaction principles.
      </>
    ),
  },
  {
    title: 'AI Agents',
    icon: AiAgentsIcon,
    description: (
      <>
        Develop intelligent agents for robotics. Implement perception,
        decision-making, and learning capabilities in robotic systems.
      </>
    ),
  },
  {
    title: 'Simulation',
    icon: SimulationIcon,
    description: (
      <>
        Test robotics in advanced simulation environments. Validate algorithms
        and safety protocols in risk-free virtual worlds.
      </>
    ),
  },
];

function FeatureCard({ icon, title, description }) {
  const IconComponent = icon;
  return (
    <div
      className={clsx('col col--4', styles.featureCard)}
      role="region"
      aria-labelledby={`feature-card-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <div className={styles.featureCard__icon} aria-hidden="true">
        <IconComponent />
      </div>
      <h3
        id={`feature-card-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
        className={styles.featureCard__title}
      >
        {title}
      </h3>
      <p className={styles.featureCard__description}>{description}</p>
    </div>
  );
}

function FeatureCardsSection() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <section
      className={styles.featureCards}
      aria-labelledby="feature-cards-headline"
    >
      <div className={styles.featureCards__container}>
        <div className={styles.featureCards__header}>
          <h2
            id="feature-cards-headline"
            className={styles.featureCards__headline}
          >
            Key Technologies
          </h2>
          <p className={styles.featureCards__subtitle}>
            Master the cutting-edge technologies powering AI and robotics innovation
          </p>
        </div>
        <div
          className={clsx('row', styles.featureCards__grid)}
          role="list"
        >
          {FeatureList.map((props, idx) => (
            <div role="listitem" key={idx}>
              <FeatureCard {...props} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(FeatureCardsSection);