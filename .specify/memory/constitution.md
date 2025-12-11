<!-- Sync Impact Report:
Version change: 1.0.0 → 1.1.0
List of modified principles: [AI-Robotics First, Spec-Driven Development, Test-First (NON-NEGOTIABLE), Integration Testing, Observability & Documentation, Simplicity & YAGNI] → [Technical Accuracy (ROS 2, Gazebo, Unity, NVIDIA Isaac, VLA), Spec-Driven Development & Reproducible Code, Test-First (NON-NEGOTIABLE), Integration Testing for AI/Robotics Systems, Clear Instructional Documentation, Simplicity & Educational Clarity]
Added sections: Updated principles to reflect project requirements
Removed sections: N/A
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ updated
  - .specify/templates/spec-template.md ✅ updated
  - .specify/templates/tasks-template.md ✅ updated
  - .specify/templates/commands/*.md ⚠ pending
  - README.md ⚠ pending
Follow-up TODOs: None
-->

# AI/Robotics Book with RAG Chatbot Constitution

## Core Principles

### Technical Accuracy (ROS 2, Gazebo, Unity, NVIDIA Isaac, VLA)
All implementations must be technically accurate and validated against official documentation; Code examples must work with specified robotics frameworks (ROS 2, Gazebo, Unity, NVIDIA Isaac, VLA); Content must reference official docs and reputable robotics sources with IEEE citations.

### Spec-Driven Development & Reproducible Code
Every feature starts with a complete specification document; All development follows the SDD workflow (spec → plan → tasks → implementation); Code must be runnable in Spec-Kit Plus environment; Specifications must be validated with acceptance criteria before implementation begins.

### Test-First (NON-NEGOTIABLE)
TDD mandatory: Tests written → User approved → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced; All features must be testable with clear acceptance criteria before implementation; Code must execute without errors in the target environment.

### Integration Testing for AI/Robotics Systems
Focus areas requiring integration tests: Full RAG architecture (FastAPI, Qdrant, Neon, OpenAI Agents/ChatKit), API contracts between AI/robotics components, External service integrations, End-to-end functionality of RAG chatbot, Data flow between system modules.

### Clear Instructional Documentation
All code must be well-documented with educational explanations suitable for AI/robotics learners; Content must be clear, instructional writing for AI/robotics learners; Docusaurus-compatible structure required; Diagrams must be reproducible from text/code; RAG chatbot answers only from book content or user-selected text.

### Simplicity & Educational Clarity
Start simple, avoid over-engineering; Only implement features that directly support AI/robotics learning objectives; Minimal viable solutions preferred over complex architectures; Focus on educational clarity over production complexity; Content must be reproducible and verified against official standards.

## Additional Constraints

Technology Stack: Python (FastAPI, Qdrant), JavaScript (Docusaurus), with ROS 2, Gazebo, Unity, NVIDIA Isaac, VLA integration
Compliance: IEEE citation standards, official documentation references, verified robotics content
Deployment: GitHub Pages deployment required, all code must be runnable in Spec-Kit Plus
Security: RAG chatbot restricted to book content and user-selected text only
Scope: 8–12 chapters (~20k–30k words), complete RAG architecture implementation

## Development Workflow

Code Review: All PRs must verify technical accuracy and educational value
Testing Gates: All examples must run successfully and produce expected outputs
Quality: Code must be suitable for educational purposes with clear comments and documentation
Merging: Requires validation that examples work as educational tools and match book content

## Governance

All development must align with educational mission of AI/robotics learning; Changes to core principles require explicit approval and educational justification; All examples must demonstrate practical AI/robotics applications; Development follows SDD methodology with spec → plan → tasks workflow; RAG chatbot knowledge base must be consistent with book content.

**Version**: 1.1.0 | **Ratified**: 2025-12-08 | **Last Amended**: 2025-12-08