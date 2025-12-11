---
id: 1
title: update-project-constitution
stage: constitution
date: 2025-12-08
surface: agent
model: Claude Sonnet 4.5
feature: none
branch: main
user: User
command: /sp.constitution
labels: [constitution, governance, ai-robotics]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

$ARGUMENTS

Project: AI/Spec-driven book + embedded RAG chatbot on Physical AI & Humanoid Robotics.

Core principles:
- Technical accuracy (ROS 2, Gazebo, Unity, NVIDIA Isaac, VLA)
- Clear instructional writing for AI/robotics learners
- Reproducible code (Spec-Kit Plus + Claude Code)
- Verified, source-backed robotics content
- Consistency between book and RAG chatbot knowledge base

Key standards:
- Use IEEE citations
- Reference official docs + reputable robotics sources
- Code must be runnable in Spec-Kit Plus
- Docusaurus-compatible structure
- RAG chatbot answers only from book content or user-selected text

Constraints:
- 8–12 chapters (~20k–30k words)
- Include ROS 2, Gazebo/Unity, Isaac Sim, VLA, and full RAG architecture (FastAPI, Qdrant, Neon, OpenAI Agents/ChatKit)
- GitHub Pages deployment required
- Diagrams reproducible from text/code

Success criteria:
- Book builds and deploys cleanly
- All code executes without errors
- RAG chatbot functions end-to-end
- Robotics explanations validated against official standards
- User-selected-text Q&A works reliably

## Response snapshot

Updated the project constitution to reflect the specific requirements for the AI/Robotics book with embedded RAG chatbot. The new constitution includes principles for technical accuracy with ROS 2, Gazebo, Unity, NVIDIA Isaac, VLA, spec-driven development, test-first approach, integration testing for AI/robotics systems, clear instructional documentation, and educational clarity. The version has been updated from 1.0.0 to 1.1.0.

## Outcome

- ✅ Impact: Updated project constitution to align with AI/Robotics book requirements
- 🧪 Tests: No tests needed for constitution update
- 📁 Files: .specify/memory/constitution.md updated
- 🔁 Next prompts: Continue with feature specification and planning
- 🧠 Reflection: Constitution now properly reflects the project's technical requirements and educational mission

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Begin feature specification based on updated constitution