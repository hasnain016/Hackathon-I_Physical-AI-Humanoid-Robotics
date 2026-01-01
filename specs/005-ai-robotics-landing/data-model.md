# Data Model: AI & Robotics Education Platform Landing Website

## Landing Page Structure

### LandingPage
- **sections**: Array<LandingSection> (ordered list of all 8 sections)
- **metadata**: SEO metadata for the page
- **lastUpdated**: Timestamp of last content update

### LandingSection (Abstract)
- **id**: string (unique identifier for the section)
- **title**: string (section title)
- **subtitle**: string (optional descriptive text)
- **isVisible**: boolean (whether section is displayed)

## Section-Specific Models

### HeroSection extends LandingSection
- **headline**: string (main headline text)
- **subtitle**: string (supporting subtitle)
- **ctaText**: string (call-to-action button text)
- **ctaUrl**: string (URL for CTA button)
- **illustration**: AssetReference (AI/robotics themed illustration)
- **animationEnabled**: boolean (whether to include smooth animations)

### TrustedBySection extends LandingSection
- **logos**: Array<LogoReference> (partner/client logos)
- **showTitle**: boolean (whether to show section title)
- **maxVisibleLogos**: number (max logos to show per row)

### PlatformOverviewSection extends LandingSection
- **headline**: string (overview headline)
- **description**: string (detailed description)
- **keyPoints**: Array<string> (key value propositions)

### FeatureCard
- **icon**: AssetReference (icon representing the feature)
- **title**: string (feature title)
- **description**: string (feature description)
- **technology**: string (e.g., "ROS 2", "Digital Twins", etc.)

### FeatureCardsSection extends LandingSection
- **cards**: Array<FeatureCard> (3-6 feature cards)
- **layout**: "grid" | "carousel" (how to display cards)

### LearningPathStage
- **title**: string (stage/module title)
- **description**: string (what users learn in this stage)
- **duration**: string (estimated time to complete)
- **prerequisites**: Array<string> (what's needed before this stage)

### LearningPathSection extends LandingSection
- **stages**: Array<LearningPathStage> (ordered learning path)
- **layout**: "grid" | "timeline" (how to display the path)

### TechnologyStackItem
- **icon**: AssetReference (technology icon/logo)
- **name**: string (technology name)
- **category**: "AI" | "Robotics" | "Simulation" | "Cloud" (technology category)

### TechnologyStackSection extends LandingSection
- **items**: Array<TechnologyStackItem> (technology stack items)
- **groupedByCategory**: boolean (whether to group by category)

### CTASection extends LandingSection
- **headline**: string (CTA headline)
- **subtext**: string (supporting text)
- **buttonText**: string (button text)
- **buttonUrl**: string (button destination)
- **buttonStyle**: "primary" | "secondary" (button styling)

### FooterSection extends LandingSection
- **links**: Array<FooterLink> (navigation links)
- **socialLinks**: Array<SocialLink> (social media links)
- **copyrightText**: string (copyright information)
- **showBrand**: boolean (whether to show brand information)

### FooterLink
- **text**: string (link text)
- **url**: string (destination URL)
- **category**: "navigation" | "legal" | "support" (link category)

### SocialLink
- **platform**: string (social platform name)
- **url**: string (social media URL)
- **icon**: AssetReference (social media icon)

### AssetReference
- **src**: string (asset source path)
- **alt**: string (alternative text for accessibility)
- **type**: "image" | "icon" | "illustration" (asset type)
- **dimensions**: { width: number, height: number } (optional sizing info)