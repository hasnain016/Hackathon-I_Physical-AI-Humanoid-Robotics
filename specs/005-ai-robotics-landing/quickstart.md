# Quickstart: AI & Robotics Education Platform Landing Website

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Docusaurus CLI (optional): `npm install -g @docusaurus/cli`

## Setup Instructions

### 1. Clone or Navigate to the Project Directory
```bash
cd frontend_ai  # Navigate to your Docusaurus project directory
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Create the Landing Page Components

Create the following directory structure in `src/components/`:
```
src/components/
├── HeroSection/
├── TrustedBySection/
├── PlatformOverviewSection/
├── FeatureCardsSection/
├── LearningPathSection/
├── TechnologyStackSection/
├── CTASection/
└── Footer/
```

### 4. Create the Main Landing Page

Create or update `src/pages/index.js` (or `index.tsx`) to import and use all 8 sections:

```jsx
import React from 'react';
import Layout from '@theme/Layout';
import HeroSection from '../components/HeroSection';
import TrustedBySection from '../components/TrustedBySection';
import PlatformOverviewSection from '../components/PlatformOverviewSection';
import FeatureCardsSection from '../components/FeatureCardsSection';
import LearningPathSection from '../components/LearningPathSection';
import TechnologyStackSection from '../components/TechnologyStackSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <Layout
      title="AI & Robotics Education Platform"
      description="Complete learning platform for AI engineering students, robotics learners, and developers exploring Physical AI & Humanoid Robotics">
      <HeroSection />
      <TrustedBySection />
      <PlatformOverviewSection />
      <FeatureCardsSection />
      <LearningPathSection />
      <TechnologyStackSection />
      <CTASection />
      <Footer />
    </Layout>
  );
}
```

### 5. Set Up the Color Palette

Create or update `src/styles/custom.css` with the required color palette:

```css
:root {
  /* Primary Colors */
  --ifm-color-primary: #EC4186;        /* Primary: #EC4186 */
  --ifm-color-primary-dark: #d43a78;   /* Darker shade */
  --ifm-color-primary-darker: #c83771; /* Even darker shade */
  --ifm-color-primary-darkest: #a62e5d; /* Darkest shade */
  --ifm-color-primary-light: #ed5392;   /* Lighter shade */
  --ifm-color-primary-lighter: #ee619b; /* Even lighter shade */
  --ifm-color-primary-lightest: #f287b7; /* Lightest shade */

  /* Secondary Colors */
  --ifm-color-secondary: #38124A;      /* Secondary: #38124A */
  --ifm-color-secondary-dark: #2e0f3d; /* Darker shade */
  --ifm-color-secondary-darker: #240c2f; /* Even darker shade */
  --ifm-color-secondary-darkest: #1a0922; /* Darkest shade */
  --ifm-color-secondary-light: #421557; /* Lighter shade */
  --ifm-color-secondary-lighter: #4c1765; /* Even lighter shade */
  --ifm-color-secondary-lightest: #6a218c; /* Lightest shade */

  /* Accent Colors */
  --ifm-color-accent: #EE544A;         /* Accent: #EE544A */
  --ifm-color-accent-dark: #e6453a;    /* Darker shade */
  --ifm-color-accent-darker: #e0362a;  /* Even darker shade */
  --ifm-color-accent-darkest: #c82e24; /* Darkest shade */
  --ifm-color-accent-light: #f0635a;   /* Lighter shade */
  --ifm-color-accent-lighter: #f2726a; /* Even lighter shade */
  --ifm-color-accent-lightest: #f69a91; /* Lightest shade */

  /* Background Colors */
  --ifm-color-white: #FFFFFF;          /* Background: #FFFFFF */
  --ifm-color-gray-100: #f8f9fa;       /* Light gray */
  --ifm-color-gray-900: #212529;       /* Dark gray */
}
```

### 6. Run the Development Server

```bash
npm run start
# or
yarn start
```

Your landing page will be available at `http://localhost:3000`

## Component Implementation Guide

Each section component should follow this pattern:

```jsx
import React from 'react';
import clsx from 'clsx';
import styles from './HeroSection.module.css';

const FeatureList = [
  // Data for your section
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

## Adding AI/Robotics Visual Elements

1. Place your AI/robotics-themed illustrations and icons in `src/assets/illustrations/` and `src/assets/icons/`
2. Import them into your components as needed
3. Ensure all visual elements align with the AI & Robotics education theme

## Responsive Design Guidelines

- Use Docusaurus' responsive utility classes where possible
- Implement custom media queries for complex layouts
- Test on mobile, tablet, and desktop screen sizes
- Ensure all interactive elements are accessible via keyboard

## Accessibility Checklist

- [ ] All images have appropriate alt text
- [ ] Sufficient color contrast (4.5:1 minimum)
- [ ] Keyboard navigation support
- [ ] Semantic HTML structure
- [ ] Proper heading hierarchy (h1, h2, h3, etc.)
- [ ] ARIA attributes where needed