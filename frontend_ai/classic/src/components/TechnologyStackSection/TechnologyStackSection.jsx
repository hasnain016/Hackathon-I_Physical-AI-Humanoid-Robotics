import React from 'react';
import clsx from 'clsx';
import styles from './TechnologyStackSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { AiIcon, RoboticsIcon, CloudIcon, TensorflowIcon, GazeboIcon, Ros2TechIcon } from './TechIcons';

// For simulation icon, we'll use the one from FeatureCardsSection
import { SimulationIcon } from '../FeatureCardsSection/Icons';

const TechCategories = [
  {
    id: 'ai',
    title: 'AI Technologies',
    icon: AiIcon,
    items: [
      { name: 'TensorFlow', icon: TensorflowIcon },
      { name: 'PyTorch', icon: AiIcon },
      { name: 'OpenAI', icon: AiIcon },
    ]
  },
  {
    id: 'robotics',
    title: 'Robotics',
    icon: RoboticsIcon,
    items: [
      { name: 'ROS 2', icon: Ros2TechIcon },
      { name: 'NVIDIA Isaac', icon: RoboticsIcon },
      { name: 'VLA Systems', icon: RoboticsIcon },
    ]
  },
  {
    id: 'simulation',
    title: 'Simulation',
    icon: SimulationIcon,
    items: [
      { name: 'Gazebo', icon: GazeboIcon },
      { name: 'Unity', icon: SimulationIcon },
      { name: 'Isaac Sim', icon: SimulationIcon },
    ]
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    icon: CloudIcon,
    items: [
      { name: 'AWS', icon: CloudIcon },
      { name: 'Azure', icon: CloudIcon },
      { name: 'GCP', icon: CloudIcon },
    ]
  }
];

function TechItem({ item }) {
  const IconComponent = item.icon;
  return (
    <div
      className={styles.techStack__item}
      role="listitem"
    >
      <div className={styles.techStack__itemIcon}>
        <IconComponent />
      </div>
      <h4 className={styles.techStack__itemName}>{item.name}</h4>
    </div>
  );
}

function TechCategory({ category }) {
  const IconComponent = category.icon;
  return (
    <div className={styles.techStack__category} role="region" aria-labelledby={`category-title-${category.id}`}>
      <h3 id={`category-title-${category.id}`} className={styles.techStack__categoryTitle}>
        <IconComponent />
        {category.title}
      </h3>
      <div className={styles.techStack__items} role="list">
        {category.items.map((item, index) => (
          <TechItem key={index} item={item} />
        ))}
      </div>
    </div>
  );
}

function TechnologyStackSection() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <section
      className={styles.techStack}
      aria-labelledby="tech-stack-headline"
    >
      <div className={styles.techStack__container}>
        <div className={styles.techStack__header}>
          <h2 id="tech-stack-headline" className={styles.techStack__headline}>Technology Stack</h2>
          <p className={styles.techStack__subtitle}>
            Built with industry-leading technologies and frameworks
          </p>
        </div>
        <div className={styles.techStack__categories} role="list">
          {TechCategories.map((category, index) => (
            <TechCategory key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(TechnologyStackSection);