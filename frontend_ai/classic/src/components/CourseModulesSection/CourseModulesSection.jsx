import React from 'react';
import clsx from 'clsx';
import styles from './CourseModulesSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

// Simple SVG icons for the modules
const Ros2Icon = () => (
  <svg className={styles.moduleIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#a986b8" strokeWidth="2"/>
    <path d="M8 12H16M12 8L16 12L12 16" stroke="#a986b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const AiIcon = () => (
  <svg className={styles.moduleIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke="#a986b8" strokeWidth="2"/>
    <path d="M9 9L15 15M15 9L9 15" stroke="#a986b8" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="1" fill="#a986b8"/>
  </svg>
);

const ControlIcon = () => (
  <svg className={styles.moduleIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#a986b8" strokeWidth="2"/>
    <path d="M12 6V12L16 14" stroke="#a986b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 16C8 16 10 14 12 14C14 14 16 16 16 16" stroke="#a986b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const InteractionIcon = () => (
  <svg className={styles.moduleIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="4" stroke="#a986b8" strokeWidth="2"/>
    <path d="M5 20C5 16.134 8.13401 13 12 13C15.866 13 19 16.134 19 20" stroke="#a986b8" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 12L20 8M20 8L16 4M20 8H8" stroke="#a986b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ModuleCards = [
  {
    id: 'ros2',
    title: 'ROS 2 Architecture',
    description: 'Learn the fundamentals of Robot Operating System 2, including nodes, topics, services, and actions that form the backbone of robotic communication.',
    icon: Ros2Icon,
    link: '/docs/modules/ros2-architecture/core-concepts'
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Discover how artificial intelligence and machine learning algorithms enhance robotic capabilities for perception, learning, and adaptation.',
    icon: AiIcon,
    link: '/docs/modules/isaac-robot-brain/index'
  },
  {
    id: 'control',
    title: 'Robot Control Systems',
    description: 'Master robotic control systems with feedback control, trajectory planning, and real-time control architectures for precise movement.',
    icon: ControlIcon,
    link: '/docs/modules/isaac-robot-brain/nav2-path-planning'
  },
  {
    id: 'interaction',
    title: 'Human-Robot Interaction',
    description: 'Explore interfaces for effective collaboration between humans and robots, including safety protocols and communication methods.',
    icon: InteractionIcon,
    link: '/docs/modules/vla-robotics/cognitive-planning'
  }
];

function ModuleCard({ module }) {
  const IconComponent = module.icon;
  return (
    <div className={styles.moduleCard} role="listitem">
      <div className={styles.moduleCard__icon}>
        <IconComponent />
      </div>
      <h3 className={styles.moduleCard__title}>{module.title}</h3>
      <p className={styles.moduleCard__description}>{module.description}</p>
      <a
        href={module.link}
        className={styles.moduleCard__button}
        role="button"
        aria-label={`Explore ${module.title} module`}
      >
        Explore Module
      </a>
    </div>
  );
}

function CourseModulesSection() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <section className={styles.courseModules} aria-labelledby="course-modules-headline">
      <div className={styles.courseModules__container}>
        <div className={styles.courseModules__header}>
          <h2 id="course-modules-headline" className={styles.courseModules__headline}>
            Course Modules
          </h2>
          <p className={styles.courseModules__subtitle}>
            Explore our comprehensive curriculum designed for AI and robotics enthusiasts
          </p>
        </div>
        <div className={styles.courseModules__grid} role="list">
          {ModuleCards.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(CourseModulesSection);