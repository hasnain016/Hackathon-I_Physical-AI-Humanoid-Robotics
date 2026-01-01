import React from 'react';
import clsx from 'clsx';
import styles from './LearningPathSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { BeginnerStageIcon, IntermediateStageIcon, AdvancedStageIcon } from './StageIcons';

const LearningPathStages = [
  {
    id: 'beginner',
    title: 'Beginner',
    description: 'Introduction to AI and robotics concepts. Learn the fundamentals of robotics, basic programming, and core AI principles.',
    duration: '2 weeks',
    icon: BeginnerStageIcon,
    modules: ['ROS 2 Basics', 'Python for Robotics', 'Basic Sensors'],
    skills: ['Robot Navigation', 'Simple Control Systems'],
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    description: 'Advanced robotics programming. Dive deeper into ROS 2, sensor integration, and robot control systems.',
    duration: '4 weeks',
    icon: IntermediateStageIcon,
    modules: ['Advanced ROS 2', 'Computer Vision', 'Path Planning'],
    skills: ['SLAM Algorithms', 'Sensor Fusion', 'Motion Planning'],
  },
  {
    id: 'advanced',
    title: 'Advanced',
    description: 'Humanoid robotics and AI integration. Master complex robotic systems, advanced AI algorithms, and multimodal robotics.',
    duration: '6 weeks',
    icon: AdvancedStageIcon,
    modules: ['AI Integration', 'Humanoid Control', 'Multimodal Systems'],
    skills: ['Deep Learning', 'Human-Robot Interaction', 'Autonomous Systems'],
  },
];

function LearningPathStage({ stage, isLeft }) {
  const IconComponent = stage.icon;
  return (
    <div className={clsx(styles.learningPath__stage, isLeft ? styles['learningPath__stage--left'] : styles['learningPath__stage--right'])}>
      <div className={styles.learningPath__stageIndicator} aria-hidden="true"></div>
      <div
        className={styles.learningPath__stageContent}
        role="region"
        aria-labelledby={`stage-title-${stage.id}`}
      >
        <div className={styles.learningPath__stageIcon} aria-hidden="true">
          <IconComponent />
        </div>
        <h3 id={`stage-title-${stage.id}`} className={styles.learningPath__stageTitle}>
          {stage.title}
        </h3>
        <p className={styles.learningPath__stageDescription}>{stage.description}</p>
        <div className={styles.learningPath__stageDetails}>
          <div className={styles.learningPath__modules}>
            <h4 className={styles.learningPath__sectionTitle}>Key Modules:</h4>
            <ul className={styles.learningPath__list}>
              {stage.modules.map((module, index) => (
                <li key={index} className={styles.learningPath__listItem}>
                  {module}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.learningPath__skills}>
            <h4 className={styles.learningPath__sectionTitle}>Skills Acquired:</h4>
            <ul className={styles.learningPath__list}>
              {stage.skills.map((skill, index) => (
                <li key={index} className={styles.learningPath__listItem}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <span className={styles.learningPath__stageDuration}>{stage.duration}</span>
      </div>
    </div>
  );
}

function LearningPathSection() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <section
      className={styles.learningPath}
      aria-labelledby="learning-path-headline"
    >
      <div className={styles.learningPath__container}>
        <div className={styles.learningPath__header}>
          <h2 id="learning-path-headline" className={styles.learningPath__headline}>Learning Path</h2>
          <p className={styles.learningPath__subtitle}>
            Follow our structured learning path to master AI and robotics step by step
          </p>
        </div>
        <div className={styles.learningPath__timeline}>
          {LearningPathStages.map((stage, index) => (
            <LearningPathStage
              key={stage.id}
              stage={stage}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(LearningPathSection);