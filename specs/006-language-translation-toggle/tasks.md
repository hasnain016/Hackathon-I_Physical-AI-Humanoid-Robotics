# Implementation Tasks: Language Translation Toggle

**Feature**: Language Translation Toggle
**Branch**: `006-language-translation-toggle`
**Input**: Feature specification and implementation plan from `/specs/006-language-translation-toggle/`

## Implementation Strategy

This feature implements a bilingual language toggle for the Docusaurus-based educational website, allowing users to switch between English (default) and Urdu languages. The implementation uses React Context for state management, localStorage for preference persistence, and CSS for RTL layout support.

## Dependencies

- User Story 2 (Language Toggle Functionality) depends on foundational components from Phase 2
- User Story 3 (Language Preference Persistence) depends on User Story 2
- User Story 5 (RTL Layout Support) depends on User Story 2

## Parallel Execution Examples

- Translation files (en.json, ur.json) can be created in parallel with context setup
- CSS files can be created in parallel with component development
- Component styling can be done in parallel with functionality implementation

---

## Phase 1: Setup Tasks

### Goal
Prepare the project structure and initialize the language toggle feature components.

- [X] T001 Create source directories for language toggle components in `frontend_ai/classic/src/contexts/`
- [X] T002 Create source directories for language toggle components in `frontend_ai/classic/src/hooks/`
- [X] T003 Create source directories for language toggle components in `frontend_ai/classic/src/components/LanguageToggle/`
- [X] T004 Create source directories for language toggle components in `frontend_ai/classic/src/translations/`
- [X] T005 Create source directories for language toggle components in `frontend_ai/classic/src/css/`

---

## Phase 2: Foundational Tasks

### Goal
Implement the core infrastructure needed for language management across all user stories.

- [X] T006 [P] Create Language Context with state management in `frontend_ai/classic/src/contexts/LanguageContext.tsx`
- [X] T007 [P] Create Language Context interface and types in `frontend_ai/classic/src/contexts/LanguageContext.tsx`
- [X] T008 [P] Implement language preference loading from localStorage in `frontend_ai/classic/src/contexts/LanguageContext.tsx`
- [X] T009 [P] Implement language switching functionality in `frontend_ai/classic/src/contexts/LanguageContext.tsx`
- [X] T010 [P] Implement translation loading mechanism in `frontend_ai/classic/src/contexts/LanguageContext.tsx`
- [X] T011 [P] Implement RTL layout switching for Urdu in `frontend_ai/classic/src/contexts/LanguageContext.tsx`
- [X] T012 [P] Export useLanguage hook from LanguageContext in `frontend_ai/classic/src/contexts/LanguageContext.tsx`
- [X] T013 [P] Create empty English translation file in `frontend_ai/classic/src/translations/en.json`
- [X] T014 [P] Create empty Urdu translation file in `frontend_ai/classic/src/translations/ur.json`
- [X] T015 [P] Create RTL CSS file in `frontend_ai/classic/src/css/rtl.css`

---

## Phase 3: User Story 1 - English Default Experience (Priority: P1)

### Goal
Ensure the site loads in English by default for all users without requiring any user interaction.

**Independent Test Criteria**: Can be fully tested by visiting any page and verifying that content displays in English by default, delivering the same educational experience as before.

**Acceptance Scenarios**:
1. Given user visits any page on the website, When page loads, Then all content displays in English by default
2. Given user has never interacted with language toggle, When user navigates between pages, Then content remains in English

- [X] T016 [US1] Initialize currentLanguage to 'en' by default in LanguageContext
- [X] T017 [US1] Set availableLanguages to ['en', 'ur'] in LanguageContext
- [X] T018 [US1] Verify default language is loaded from localStorage or defaults to 'en'
- [X] T019 [US1] Test that application starts with English content by default

---

## Phase 4: User Story 2 - Language Toggle Functionality (Priority: P1)

### Goal
Enable users to click a language toggle button in the navbar to instantly switch content to Urdu, with the toggle UI matching the existing website theme.

**Independent Test Criteria**: Can be fully tested by clicking the language toggle button and verifying content switches to Urdu instantly, delivering immediate value to Urdu-speaking students.

**Acceptance Scenarios**:
1. Given user is viewing English content, When user clicks language toggle button, Then page content switches to Urdu instantly without reload
2. Given user has switched to Urdu content, When user clicks language toggle button again, Then page content switches back to English instantly without reload
3. Given language toggle button exists in navbar, When user views any page, Then toggle is visible and accessible

- [X] T020 [US2] Create LanguageToggle component in `frontend_ai/classic/src/components/LanguageToggle/index.tsx`
- [X] T021 [US2] Implement language toggle button functionality in `frontend_ai/classic/src/components/LanguageToggle/index.tsx`
- [X] T022 [US2] Add proper ARIA labels for accessibility in `frontend_ai/classic/src/components/LanguageToggle/index.tsx`
- [X] T023 [US2] Add visual indicators for current language in `frontend_ai/classic/src/components/LanguageToggle/index.tsx`
- [X] T024 [US2] Style the toggle button to match existing website theme
- [X] T025 [US2] Test instant language switching without page reload
- [X] T026 [US2] Verify toggle functionality works in navbar context

---

## Phase 5: User Story 3 - Language Preference Persistence (Priority: P2)

### Goal
Ensure users' language preferences persist across page navigation and browser sessions using localStorage, ensuring consistent experience.

**Independent Test Criteria**: Can be fully tested by switching languages, navigating to different pages, and verifying the language preference is maintained.

**Acceptance Scenarios**:
1. Given user has selected Urdu language, When user navigates to different pages, Then content remains in Urdu
2. Given user has set language preference, When user closes and reopens browser, Then language preference is preserved
3. Given user has selected a language, When user refreshes page, Then content remains in selected language

- [X] T027 [US3] Implement localStorage persistence for language preference
- [X] T028 [US3] Load language preference on initial page load from localStorage
- [X] T029 [US3] Test language preference persistence across page navigation
- [X] T030 [US3] Test language preference persistence across browser sessions
- [X] T031 [US3] Test language preference persistence after page refresh

---

## Phase 6: User Story 4 - Technical Content Preservation (Priority: P1)

### Goal
Ensure code blocks, technical terms, and programming examples remain in English regardless of selected language to preserve educational accuracy.

**Independent Test Criteria**: Can be fully tested by switching to Urdu and verifying that code examples remain in English, delivering accurate technical information.

**Acceptance Scenarios**:
1. Given user has switched to Urdu language, When page contains code blocks, Then code blocks remain in English
2. Given user has switched to Urdu language, When page contains technical terms, Then technical terms remain in English

- [X] T032 [US4] Identify all code block elements that should remain in English
- [X] T033 [US4] Implement logic to preserve code blocks in English regardless of language setting
- [X] T034 [US4] Ensure technical terms and programming examples remain in English
- [X] T035 [US4] Test that code blocks are not translated when switching languages
- [X] T036 [US4] Verify technical content preservation across all page types

---

## Phase 7: User Story 5 - RTL Layout Support (Priority: P2)

### Goal
Ensure Urdu content renders correctly using RTL (right-to-left) layout and alignment to provide proper reading experience.

**Independent Test Criteria**: Can be fully tested by switching to Urdu and verifying text alignment and layout are appropriate for RTL reading.

**Acceptance Scenarios**:
1. Given user has switched to Urdu language, When page loads, Then text renders with RTL alignment
2. Given user has switched to Urdu language, When user reads content, Then layout supports proper RTL reading flow

- [X] T037 [US5] Add RTL CSS rules for text direction in `frontend_ai/classic/src/css/rtl.css`
- [X] T038 [US5] Add RTL CSS rules for navbar alignment in `frontend_ai/classic/src/css/rtl.css`
- [X] T039 [US5] Add RTL CSS rules for content containers in `frontend_ai/classic/src/css/rtl.css`
- [X] T040 [US5] Add RTL CSS rules for menu items in `frontend_ai/classic/src/css/rtl.css`
- [X] T041 [US5] Add RTL CSS rules for pagination in `frontend_ai/classic/src/css/rtl.css`
- [X] T042 [US5] Add RTL CSS rules for sidebar in `frontend_ai/classic/src/css/rtl.css`
- [X] T043 [US5] Test RTL layout rendering when Urdu is selected
- [X] T044 [US5] Verify proper RTL reading flow for Urdu content

---

## Phase 8: Polish & Cross-Cutting Concerns

### Goal
Complete integration with Docusaurus, add error handling, and ensure comprehensive testing.

- [X] T045 Integrate LanguageProvider with Docusaurus layout in `frontend_ai/classic/src/theme/Layout/index.tsx`
- [X] T046 Add custom language toggle to Docusaurus config in `frontend_ai/classic/docusaurus.config.ts`
- [X] T047 Add error handling for translation loading failures
- [X] T048 Implement fallback to English when Urdu translations fail
- [X] T049 Add performance optimization for language switching (under 500ms)
- [X] T050 Test language toggle functionality across all Docusaurus page types
- [X] T051 Verify language toggle works on Landing Page, Book, About, and Docs pages
- [X] T052 Add comprehensive testing for all user scenarios
- [X] T053 Update documentation with language toggle usage instructions
- [X] T054 Perform final integration testing of all language toggle features