<!-- SYNC IMPACT REPORT
Version change: N/A → 1.0.0
Added sections: All principles and standards for the Unified Book + RAG Chatbot Capstone on Physical AI & Humanoid Robotics project
Removed sections: N/A
Templates requiring updates: ⚠ pending (plan-template.md, spec-template.md, tasks-template.md)
Follow-up TODOs: None
-->

# Project Constitution

## Project Information

- **Project Name**: Unified Book + RAG Chatbot Capstone on Physical AI & Humanoid Robotics
- **Constitution Version**: 1.0.0
- **Ratification Date**: 2025-12-23
- **Last Amended Date**: 2025-12-23

## Core Principles

### Technical Accuracy
**Rule**: All robotic system descriptions must be grounded in established robotics standards (ROS 2, Gazebo, Unity, NVIDIA Isaac, VLA systems) and verifiable through official documentation.
**Rationale**: Ensures the educational content meets professional robotics engineering standards and can be trusted by readers with intermediate-advanced AI/robotics background.

### Pedagogical Clarity
**Rule**: Content must be structured for clear understanding by an audience with intermediate–advanced AI/robotics background.
**Rationale**: The book and chatbot must serve their educational purpose effectively without oversimplifying complex robotics concepts.

### Reproducibility
**Rule**: All explanations must be backed by executable code examples within Spec-Kit Plus or Claude Code framework.
**Rationale**: Readers must be able to reproduce the examples and workflows described in the book, ensuring practical learning outcomes.

### Engineering Rigor
**Rule**: All methodologies must follow verifiable robotics practices with traceable sources from official documentation, standards, whitepapers, or academic research.
**Rationale**: Maintains the technical integrity and professional credibility of the content for advanced practitioners.

### Consistency
**Rule**: Book content and RAG chatbot knowledge base must remain synchronized and consistent.
**Rationale**: Ensures users receive consistent information regardless of whether they access content through the book or interact with the chatbot.

### Safety and Alignment
**Rule**: All content must adhere to robotics safety guidelines and responsible AI principles.
**Rationale**: Critical for humanoid robotics applications where safety and ethical considerations are paramount.

## Key Standards

### Verification Requirements
- All robotic system descriptions must be verifiable through official documentation (ROS 2, NVIDIA Isaac, OpenAI, Gazebo, Unity)
- Minimum 40% of factual claims must reference primary or canonical technical sources (official docs, standards, whitepapers, academic robotics research)
- Citation format: IEEE style (suitable for robotics/engineering texts)

### Code Quality
- Code snippets must be validated and executable within Spec-Kit Plus or Claude Code
- All code examples must run without syntax errors
- Code must follow established patterns for the respective frameworks (ROS 2, NVIDIA Isaac, etc.)

### Content Structure
- Book content must be structured for Docusaurus with modular, spec-driven architecture
- RAG chatbot answers must rely only on book content or user-selected text
- All diagrams must be reproducible from text prompts or code

## Constraints

### Project Scope
- Book length: equivalent of 8–12 chapters (~20,000–30,000 words)
- GitHub Pages deployment required
- Book must compile cleanly with Docusaurus and Spec-Kit Plus
- RAG chatbot must run end-to-end with no missing dependencies

### Required Implementation Modules
The project must include hands-on guides for:
- ROS 2 nodes, topics, services
- Gazebo & Unity simulation workflows
- NVIDIA Isaac Sim + Isaac ROS pipelines
- VLA systems (Whisper → LLM → ROS 2 action sequencing)
- FastAPI + Qdrant + Neon Postgres + OpenAI Agents/ChatKit RAG architecture

## Success Criteria

### Technical Validation
- Book builds successfully with Docusaurus + Spec-Kit Plus
- GitHub Pages deployment verified
- RAG chatbot answers correctly using only allowed data sources
- All robotics content validated against official frameworks

### Educational Validation
- Code examples run without syntax errors
- User can select text in the book and get accurate chatbot answers
- All modules (ROS 2, Gazebo/Unity, Isaac, VLA) fully explained with diagrams, workflows, and examples

### Quality Assurance
- All content meets IEEE citation standards
- Safety and responsible AI guidelines properly implemented
- Modular architecture enables maintainability and updates

## Governance

### Amendment Procedure
Changes to this constitution require:
1. Technical review by domain experts in robotics/AI
2. Verification that changes don't conflict with established robotics standards
3. Testing of all affected code examples and workflows
4. Approval by project maintainers

### Versioning Policy
- MAJOR: Backward incompatible changes to core principles or fundamental project direction
- MINOR: Addition of new principles or material expansion of guidance
- PATCH: Clarifications, wording, typo fixes, non-semantic refinements

### Compliance Review
Regular reviews should verify:
- All content continues to meet technical accuracy standards
- Code examples remain executable with current frameworks
- Safety and ethical guidelines remain current with best practices