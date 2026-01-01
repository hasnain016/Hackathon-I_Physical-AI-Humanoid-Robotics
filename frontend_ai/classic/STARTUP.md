# AI & Robotics Education Platform - Startup Guide

## Getting Started

To run the AI & Robotics Education Platform landing website locally, follow these steps:

### 1. Navigate to the project directory
```bash
cd frontend_ai/classic
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm start
```

This will start the Docusaurus development server and open your browser to `http://localhost:3000`.

## Project Structure

The landing page is built with Docusaurus and React components. All the components are located in the `src/components/` directory:

- `HeroSection/` - Main hero section with headline and CTA
- `FeatureCardsSection/` - Feature cards for different technologies
- `LearningPathSection/` - Learning path timeline
- `TechnologyStackSection/` - Technology stack display
- `CTASection/` - Call-to-action section
- `TrustedBySection/` - Partner/client logos
- `PlatformOverviewSection/` - Platform overview
- `Footer/` - Footer with links and social icons

## Key Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: Follows WCAG 2.1 AA guidelines
- **Color Palette**: Uses the specified colors (#EC4186, #38124A, #EE544A, #91ADC8)
- **Modern UI**: Clean, minimal design with flat + soft-illustration style

## Building for Production

To build the website for production:

```bash
npm run build
```

The built files will be in the `build/` directory and can be deployed to any static hosting service.

## Troubleshooting

If images are not displaying:
1. Make sure all SVG components are properly imported as React components
2. Verify that the development server is running
3. Check the browser console for any error messages