import React, { useState } from 'react';
import clsx from 'clsx';
import styles from './SkillAssessmentSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const quizQuestions = [
  {
    id: 1,
    question: "What is your current experience with robotics?",
    options: [
      { value: "beginner", label: "Complete beginner - Never worked with robots" },
      { value: "novice", label: "Novice - Some basic knowledge" },
      { value: "intermediate", label: "Intermediate - Have built or programmed robots" },
      { value: "advanced", label: "Advanced - Professional experience in robotics" }
    ]
  },
  {
    id: 2,
    question: "Which area of robotics interests you most?",
    options: [
      { value: "ros", label: "ROS/ROS2 - Robot Operating System" },
      { value: "ai", label: "AI/ML - Artificial Intelligence for Robotics" },
      { value: "control", label: "Control Systems - Motion and trajectory planning" },
      { value: "hri", label: "Human-Robot Interaction - Collaboration and interfaces" }
    ]
  },
  {
    id: 3,
    question: "What is your programming background?",
    options: [
      { value: "none", label: "No programming experience" },
      { value: "basic", label: "Basic programming knowledge" },
      { value: "intermediate", label: "Intermediate - Python, C++, or similar" },
      { value: "advanced", label: "Advanced - Multiple languages and frameworks" }
    ]
  },
  {
    id: 4,
    question: "What is your primary goal?",
    options: [
      { value: "learn", label: "Learn robotics as a hobbyist" },
      { value: "career", label: "Transition to a robotics career" },
      { value: "project", label: "Build a specific robotics project" },
      { value: "research", label: "Research in robotics and AI" }
    ]
  }
];

function SkillAssessmentSection() {
  const { siteConfig } = useDocusaurusContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [recommendedPath, setRecommendedPath] = useState(null);

  const handleAnswer = (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateRecommendedPath(newAnswers);
      setShowResults(true);
    }
  };

  const calculateRecommendedPath = (userAnswers) => {
    // Simple logic to recommend a learning path based on answers
    const experience = userAnswers[1];
    const interest = userAnswers[2];
    const programming = userAnswers[3];
    const goal = userAnswers[4];

    let path = {
      title: "Personalized Learning Path",
      modules: [],
      description: "Based on your responses, we recommend this learning path:"
    };

    // Determine recommended modules based on answers
    if (experience === "beginner" || programming === "none" || programming === "basic") {
      path.modules.push({
        id: "foundations",
        title: "Robotics Foundations",
        description: "Start with the basics of robotics, programming, and mathematics",
        link: "/docs/modules/ros2-architecture/intro"
      });
    }

    if (interest === "ros") {
      path.modules.push({
        id: "ros",
        title: "ROS 2 Architecture",
        description: "Master the Robot Operating System fundamentals",
        link: "/docs/modules/ros2-architecture/core-concepts"
      });
    }

    if (interest === "ai") {
      path.modules.push({
        id: "ai",
        title: "AI & Machine Learning for Robotics",
        description: "Learn AI algorithms for robotic applications",
        link: "/docs/modules/isaac-robot-brain/index"
      });
    }

    if (interest === "control") {
      path.modules.push({
        id: "control",
        title: "Robot Control Systems",
        description: "Master feedback control and motion planning",
        link: "/docs/modules/isaac-robot-brain/nav2-path-planning"
      });
    }

    if (interest === "hri") {
      path.modules.push({
        id: "hri",
        title: "Human-Robot Interaction",
        description: "Design effective human-robot collaboration systems",
        link: "/docs/modules/vla-robotics/cognitive-planning"
      });
    }

    if (goal === "career" || experience === "advanced") {
      path.modules.push({
        id: "advanced",
        title: "Advanced Robotics Projects",
        description: "Apply your knowledge in complex real-world projects",
        link: "/docs/projects/advanced"
      });
    }

    setRecommendedPath(path);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
    setRecommendedPath(null);
  };

  if (showResults && recommendedPath) {
    return (
      <section className={styles.skillAssessment} aria-labelledby="skill-assessment-headline">
        <div className={styles.skillAssessment__container}>
          <div className={styles.skillAssessment__header}>
            <h2 id="skill-assessment-headline" className={styles.skillAssessment__headline}>
              Your Personalized Learning Path
            </h2>
            <p className={styles.skillAssessment__subtitle}>
              {recommendedPath.description}
            </p>
          </div>

          <div className={styles.resultsContainer}>
            <div className={styles.recommendedModules}>
              {recommendedPath.modules.map((module, index) => (
                <div key={module.id} className={styles.moduleCard}>
                  <div className={styles.moduleIndex}>{index + 1}</div>
                  <div className={styles.moduleContent}>
                    <h3 className={styles.moduleTitle}>{module.title}</h3>
                    <p className={styles.moduleDescription}>{module.description}</p>
                    <a
                      href={module.link}
                      className={styles.moduleButton}
                      role="button"
                      aria-label={`Start ${module.title} module`}
                    >
                      Start Module
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={resetQuiz}
              className={styles.resetButton}
              aria-label="Take quiz again"
            >
              Retake Assessment
            </button>
          </div>
        </div>
      </section>
    );
  }

  const currentQuestion = quizQuestions[currentStep];

  return (
    <section className={styles.skillAssessment} aria-labelledby="skill-assessment-headline">
      <div className={styles.skillAssessment__container}>
        <div className={styles.skillAssessment__header}>
          <h2 id="skill-assessment-headline" className={styles.skillAssessment__headline}>
            Find Your Learning Path
          </h2>
          <p className={styles.skillAssessment__subtitle}>
            Answer a few questions to get personalized course recommendations
          </p>
        </div>

        <div className={styles.quizContainer}>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${((currentStep + 1) / quizQuestions.length) * 100}%` }}
            ></div>
          </div>

          <div className={styles.questionContainer}>
            <h3 className={styles.questionNumber}>
              Question {currentStep + 1} of {quizQuestions.length}
            </h3>
            <h4 className={styles.questionText}>
              {currentQuestion.question}
            </h4>

            <div className={styles.optionsContainer}>
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(currentQuestion.id, option.value)}
                  className={styles.optionButton}
                  role="button"
                  aria-label={option.label}
                >
                  <div className={styles.optionContent}>
                    <div className={styles.optionIndex}>{String.fromCharCode(65 + index)}</div>
                    <span className={styles.optionLabel}>{option.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(SkillAssessmentSection);