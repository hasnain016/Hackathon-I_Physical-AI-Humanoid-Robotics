# Data Model: Language Translation Toggle

## Language Preference Entity

**Name**: LanguagePreference
**Description**: User's selected language preference stored in localStorage
**Fields**:
- `languageCode` (string): Two-letter language code ("en" | "ur")
- `timestamp` (number): Unix timestamp of when preference was set
- `persisted` (boolean): Whether the preference should persist across sessions

**Validation Rules**:
- `languageCode` must be one of the supported languages ("en", "ur")
- `timestamp` must be a valid Unix timestamp
- `persisted` must be a boolean value

**State Transitions**:
- Default state: `languageCode` = "en", `timestamp` = current time, `persisted` = true
- On toggle: `languageCode` changes to opposite language, `timestamp` updates, `persisted` remains true

## Language Context State

**Name**: LanguageContextState
**Description**: State managed by React Context for the language toggle functionality
**Fields**:
- `currentLanguage` (string): Currently active language ("en" | "ur")
- `availableLanguages` (array): List of supported languages
- `isLoading` (boolean): Whether language data is being loaded
- `translations` (object): Current translation strings based on selected language

**Validation Rules**:
- `currentLanguage` must be one of the `availableLanguages`
- `availableLanguages` must contain at least one language
- `isLoading` must be a boolean value
- `translations` must be an object with string values

## Translation Content Entity

**Name**: TranslationContent
**Description**: Collection of translatable strings organized by language
**Fields**:
- `languageCode` (string): Two-letter language code ("en" | "ur")
- `strings` (object): Key-value pairs of translatable strings
- `metadata` (object): Additional information about the translation

**Validation Rules**:
- `languageCode` must match the expected format
- `strings` must be a valid JSON object
- Each key in `strings` must have a corresponding value

## Language Toggle Component Props

**Name**: LanguageToggleProps
**Description**: Properties for the language toggle UI component
**Fields**:
- `className` (string): CSS class name for styling
- `showLabels` (boolean): Whether to show language labels on the toggle
- `disabled` (boolean): Whether the toggle is disabled
- `onLanguageChange` (function): Callback function when language changes

**Validation Rules**:
- `className` must be a string if provided
- `showLabels` must be a boolean if provided
- `disabled` must be a boolean if provided
- `onLanguageChange` must be a function if provided