import React from 'react';
import Layout from '@theme/Layout';
import HeroSection from '../components/HeroSection/HeroSection';
import TrustedBySection from '../components/TrustedBySection/TrustedBySection';
import PlatformOverviewSection from '../components/PlatformOverviewSection/PlatformOverviewSection';
import CourseModulesSection from '../components/CourseModulesSection/CourseModulesSection';
import LearningPathSection from '../components/LearningPathSection/LearningPathSection';
import CTASection from '../components/CTASection/CTASection';
import TestimonialsSection from '../components/TestimonialsSection/TestimonialsSection';
import PlatformFeaturesSection from '../components/PlatformFeaturesSection/PlatformFeaturesSection';
import AIIllustrations from '../components/AIIllustrations/AIIllustrations';
import SkillAssessmentSection from '../components/SkillAssessmentSection/SkillAssessmentSection';
import FreeTrialSection from '../components/FreeTrialSection/FreeTrialSection';

export default function Home(): JSX.Element {
  return (
    <Layout
      title={`AI & Robotics Education Platform`}
      description="Complete learning platform for AI engineering students, robotics learners, and developers exploring Physical AI & Humanoid Robotics">
      {/* Beautiful animated background shapes */}
      <div className="background-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      <main>
        <HeroSection />
        <TrustedBySection />
        <PlatformOverviewSection />
        <PlatformFeaturesSection />
        <SkillAssessmentSection />
        <AIIllustrations />
        <CourseModulesSection />
        <LearningPathSection />
        <TestimonialsSection />
        <FreeTrialSection />
        <CTASection />
      </main>
    </Layout>
  );
}