# Claude Agent Context: AI & Robotics Education Platform

## Project Context
- Project: Unified Book + RAG Chatbot Capstone on Physical AI & Humanoid Robotics
- Current Feature: Landing Website UI for AI & Robotics Education Platform
- Feature ID: 005-ai-robotics-landing
- Implementation Stack: Docusaurus, React, TypeScript, CSS Modules

## Technology Stack
- **Frontend Framework**: Docusaurus v3 with React 18
- **Styling**: CSS Modules with custom color palette (#EC4186, #38124A, #EE544A, #FFFFFF)
- **Icons/Illustrations**: React Icons, custom AI/robotics-themed graphics
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Accessibility**: WCAG 2.1 AA compliance with proper semantic HTML

## Component Structure
- **HeroSection**: Main headline, subtitle, CTA, AI/robotics illustration
- **TrustedBySection**: Partner/client logos with statistics
- **PlatformOverviewSection**: Value proposition and key points
- **FeatureCardsSection**: 3-6 cards for ROS 2, Digital Twins, Humanoid Robotics, AI Agents, Simulation
- **LearningPathSection**: Grid/timeline of educational modules
- **TechnologyStackSection**: Tech icons categorized by AI/Robotics/Simulation/Cloud
- **CTASection**: Strong call-to-action with primary color styling
- **Footer**: Minimal links, branding, social icons

## Design Guidelines
- Clean, minimal, modern UI with consistent spacing
- Flat + soft-illustration design style
- AI, robotics, humanoid, simulation-themed visuals
- Smooth section transitions
- Desktop-first, responsive-ready approach
- Proper contrast ratios (4.5:1 minimum) for accessibility

## API Contracts
- `/landing/sections` - Retrieve all landing page section data
- `/landing/stats` - Retrieve platform statistics for trusted by section
- Standard error response format for all endpoints

## File Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── HeroSection/
│   │   ├── TrustedBySection/
│   │   ├── PlatformOverviewSection/
│   │   ├── FeatureCardsSection/
│   │   ├── LearningPathSection/
│   │   ├── TechnologyStackSection/
│   │   ├── CTASection/
│   │   └── Footer/
│   ├── pages/
│   │   └── index.js (main landing page)
│   ├── styles/
│   │   └── custom.css (color palette)
│   └── assets/
│       ├── illustrations/
│       ├── icons/
│       └── images/
```

## Implementation Notes
- Each section is a separate React component for maintainability
- Use CSS Modules for scoped styling without conflicts
- Implement responsive design with Docusaurus utilities
- Follow accessibility best practices with semantic HTML and ARIA attributes
- Include proper alt text for all images and illustrations
- Ensure keyboard navigation support for all interactive elements