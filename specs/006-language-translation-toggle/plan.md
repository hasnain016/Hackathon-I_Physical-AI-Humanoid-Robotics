# Implementation Plan: Language Translation Toggle

**Branch**: `006-language-translation-toggle` | **Date**: 2025-12-31 | **Spec**: [link](../specs/006-language-translation-toggle/spec.md)
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementation of a bilingual language toggle for the Docusaurus-based educational website, allowing users to switch between English (default) and Urdu languages. The solution will use React context for state management, localStorage for preference persistence, and CSS for RTL layout support. The toggle will be integrated into the existing Docusaurus navbar with minimal disruption to the current architecture.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript/JavaScript for React components in Docusaurus environment
**Primary Dependencies**: React, Docusaurus framework, React Context API, localStorage Web API
**Storage**: localStorage for language preference persistence
**Testing**: Jest/React Testing Library for component testing
**Target Platform**: Web browsers supporting modern JavaScript and localStorage
**Project Type**: Web/Docusaurus documentation site
**Performance Goals**: Language switching completes within 500ms as specified in requirements
**Constraints**: Code blocks and technical terms must remain in English; RTL layout support for Urdu
**Scale/Scope**: Works across all Docusaurus page types (Landing, Book, About, Docs, Components)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Based on the project constitution:
- Technical Accuracy: Solution uses established patterns for internationalization in React/Docusaurus
- Pedagogical Clarity: Feature maintains educational content quality while adding accessibility
- Reproducibility: Implementation follows established Docusaurus patterns and can be verified
- Engineering Rigor: Uses React Context and localStorage following React best practices
- Consistency: Language toggle maintains consistent experience across the entire site
- Safety and Alignment: No safety concerns for this UI feature

## Project Structure

### Documentation (this feature)

```text
specs/006-language-translation-toggle/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
│   └── language-toggle-contract.md  # API contract for language toggle functionality
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
frontend_ai/classic/
├── src/
│   ├── components/
│   │   └── LanguageToggle/          # New component for language toggle
│   ├── contexts/
│   │   └── LanguageContext.tsx      # React context for language state management
│   ├── hooks/
│   │   └── useLanguage.ts           # Custom hook to access language context
│   ├── css/
│   │   └── rtl.css                  # CSS for RTL layout support
│   └── translations/
│       ├── en.json                  # English translation strings
│       └── ur.json                  # Urdu translation strings
├── static/
│   └── img/
│       └── language-icons/          # Icons for language toggle
└── docusaurus.config.ts             # Updated to include language toggle
```

**Structure Decision**: Single web application structure chosen since this is a Docusaurus documentation site enhancement. The feature will be implemented using React components, context API, and custom hooks integrated into the existing Docusaurus architecture.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|