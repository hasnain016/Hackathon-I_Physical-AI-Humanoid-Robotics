import React from 'react';
import clsx from 'clsx';
import styles from './TestimonialsSection.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const Testimonials = [
  {
    id: 'student1',
    name: 'Alex Johnson',
    role: 'Robotics Engineer',
    content: 'This course completely transformed my understanding of ROS 2. The hands-on approach and detailed explanations made complex concepts accessible.',
    rating: 5,
  },
  {
    id: 'student2',
    name: 'Sarah Chen',
    role: 'AI Developer',
    content: 'The AI integration modules were exceptional. I was able to implement advanced robotics algorithms in my own projects after completing this course.',
    rating: 5,
  },
  {
    id: 'student3',
    name: 'Michael Rodriguez',
    role: 'Computer Science Student',
    content: 'As a beginner in robotics, I found the structured learning path approach very helpful. The progression from basic to advanced concepts was perfect.',
    rating: 5,
  },
];

function TestimonialCard({ testimonial }) {
  return (
    <div className={styles.testimonialCard} role="listitem">
      <div className={styles.testimonialHeader}>
        <div className={styles.testimonialAvatar}>
          {testimonial.name.charAt(0)}
        </div>
        <div className={styles.testimonialInfo}>
          <h4 className={styles.testimonialName}>{testimonial.name}</h4>
          <p className={styles.testimonialRole}>{testimonial.role}</p>
        </div>
      </div>
      <div className={styles.testimonialContent}>
        <p className={styles.testimonialText}>"{testimonial.content}"</p>
        <div className={styles.testimonialRating}>
          {'★'.repeat(testimonial.rating)}
          {'☆'.repeat(5 - testimonial.rating)}
        </div>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <section
      className={styles.testimonials}
      aria-labelledby="testimonials-headline"
    >
      <div className={styles.testimonials__container}>
        <div className={styles.testimonials__header}>
          <h2 id="testimonials-headline" className={styles.testimonials__headline}>What Our Students Say</h2>
          <p className={styles.testimonials__subtitle}>
            Join thousands of satisfied learners who have transformed their robotics skills
          </p>
        </div>
        <div className={styles.testimonials__grid} role="list">
          {Testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(TestimonialsSection);