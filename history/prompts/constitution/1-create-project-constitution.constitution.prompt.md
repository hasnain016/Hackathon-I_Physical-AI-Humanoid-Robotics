---
id: 1
title: create-project-constitution
stage: constitution
date: 2025-12-23
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: Hasnain
command: /sp.constitution
labels: [constitution, robotics, ai, book, rag]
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

```
/sp.constitution

Project: Unified Book + RAG Chatbot Capstone on Physical AI & Humanoid Robotics

Core principles:
- Technical Accuracy grounded in robotics standards (ROS 2, Gazebo, Unity, NVIDIA Isaac, VLA systems)
- Pedagogical Clarity for an audience with intermediate–advanced AI/robotics background
- Reproducibility through code-backed explanations (Spec-Kit Plus + Claude Code)
- Engineering Rigor with verifiable robotics methodologies and traceable sources
- Consistency between book content and RAG chatbot knowledge base
- Safety and Alignment: adhere to robotics safety and responsible AI guidelines

Key standards:
- All robotic system descriptions must be verifiable through official documentation (ROS 2, NVIDIA Isaac, OpenAI, Gazebo, Unity).
- Minimum 40% of factual claims must reference primary or canonical technical sources (official docs, standards, whitepapers, academic robotics research).
- Citation format: IEEE style (suitable for robotics/engineering texts).
- Code snippets must be validated and executable within Spec-Kit Plus or Claude Code.
- Book content must be structured for Docusaurus with modular, spec-driven architecture.
- RAG chatbot answers must rely only on book content or user-selected text.
- All diagrams must be reproducible from text prompts or code.

Constraints:
- Book length: equivalent of 8–12 chapters (~20,000–30,000 words)
- Must include hands-on guides for:
  - ROS 2 nodes, topics, services
  - Gazebo & Unity simulation workflows
  - NVIDIA Isaac Sim + Isaac ROS pipelines
  - VLA systems (Whisper → LLM → ROS 2 action sequencing)
  - FastAPI + Qdrant + Neon Postgres + OpenAI Agents/ChatKit RAG architecture
- GitHub Pages deployment required
- Book must compile cleanly with Docusaurus and Spec-Kit Plus
- RAG chatbot must run end-to-end with no missing dependencies

Success criteria:
- Book builds successfully with Docusaurus + Spec-Kit Plus
- GitHub Pages deployment verified
- RAG chatbot answers correctly using only allowed data sources
- All robotics content validated against official frameworks
- Code examples run without syntax errors
- User can select text in the book and get accurate chatbot answers
- All modules (ROS 2, Gazebo/Unity, Isaac, VLA) fully explained with diagrams, workflows, and examples
- Final
```

## Response snapshot

Created the project constitution file at `.specify/memory/constitution.md` with all the specified principles, standards, constraints, and success criteria for the Unified Book + RAG Chatbot Capstone on Physical AI & Humanoid Robotics project. The constitution includes sections for Technical Accuracy, Pedagogical Clarity, Reproducibility, Engineering Rigor, Consistency, and Safety and Alignment as core principles. It also defines key standards, project constraints, and success criteria as specified in the user's requirements.

## Outcome

- ✅ Impact: Created new constitution file with all specified principles and standards
- 🧪 Tests: none
- 📁 Files: Created .specify/memory/constitution.md
- 🔁 Next prompts: None needed
- 🧠 Reflection: Constitution successfully created with all required elements from user input

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A