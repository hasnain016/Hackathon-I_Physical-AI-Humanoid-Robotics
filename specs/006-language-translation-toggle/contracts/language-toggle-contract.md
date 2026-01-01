# Language Toggle API Contract

## Overview
This document defines the API contract for the language toggle functionality in the Docusaurus-based educational website.

## Language Context API

### State Structure
```json
{
  "currentLanguage": "en | ur",
  "availableLanguages": ["en", "ur"],
  "isLoading": true | false,
  "translations": {
    "key": "translated_string"
  }
}
```

### Functions

#### changeLanguage(lang: string)
- **Description**: Changes the current language and updates the context
- **Parameters**:
  - `lang` (string): Language code ("en" or "ur")
- **Returns**: Promise<void>
- **Side effects**:
  - Updates currentLanguage in context
  - Updates translations in context
  - Persists preference to localStorage
  - Applies RTL layout for Urdu

#### t(key: string)
- **Description**: Translates a key to the current language
- **Parameters**:
  - `key` (string): Translation key
- **Returns**: string (translated value or key if not found)

## Storage API

### localStorage Interface
- **Key**: `languagePreference`
- **Value**: Language code string ("en" or "ur")
- **Persistence**: Across browser sessions

## Component API

### LanguageToggle Component Props
```json
{
  "className": "string (optional)",
  "showLabels": "boolean (optional)",
  "disabled": "boolean (optional)",
  "onLanguageChange": "function (optional)"
}
```

### LanguageToggle Events
- **onClick**: Triggered when user clicks the toggle button
  - **Payload**: New language code

## CSS Classes

### RTL Layout Classes
- `.rtl-layout`: Applied to document element when Urdu is selected
- Direction: rtl
- Text alignment: right (for RTL content)

## Error Handling

### Translation Loading Errors
- If Urdu translations fail to load, fall back to English
- Log error to console in development mode
- Maintain functionality with fallback language