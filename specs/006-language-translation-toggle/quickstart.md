# Quickstart Guide: Language Translation Toggle

## Overview
This guide provides instructions for implementing and using the language translation toggle feature for the Docusaurus-based educational website.

## Prerequisites
- Node.js and npm installed
- Docusaurus project set up
- Basic knowledge of React and TypeScript

## Installation Steps

1. **Create the Language Context**
   ```bash
   mkdir -p src/contexts
   touch src/contexts/LanguageContext.tsx
   ```

2. **Create the Custom Hook**
   ```bash
   mkdir -p src/hooks
   touch src/hooks/useLanguage.ts
   ```

3. **Create the Language Toggle Component**
   ```bash
   mkdir -p src/components/LanguageToggle
   touch src/components/LanguageToggle/index.tsx
   ```

4. **Create Translation Files**
   ```bash
   mkdir -p src/translations
   touch src/translations/en.json
   touch src/translations/ur.json
   ```

5. **Create RTL CSS**
   ```bash
   mkdir -p src/css
   touch src/css/rtl.css
   ```

## Basic Implementation

1. **Set up the Language Context** (`src/contexts/LanguageContext.tsx`):
   ```tsx
   import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

   interface LanguageContextType {
     currentLanguage: string;
     availableLanguages: string[];
     changeLanguage: (lang: string) => void;
     t: (key: string) => string;
   }

   const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

   export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
     const [currentLanguage, setCurrentLanguage] = useState<string>('en');
     const [translations, setTranslations] = useState<Record<string, string>>({});

     useEffect(() => {
       // Load language preference from localStorage
       const savedLanguage = localStorage.getItem('languagePreference');
       if (savedLanguage && ['en', 'ur'].includes(savedLanguage)) {
         setCurrentLanguage(savedLanguage);
       }

       // Load translations for current language
       loadTranslations(currentLanguage);
     }, []);

     const loadTranslations = async (lang: string) => {
       try {
         const translationModule = await import(`../translations/${lang}.json`);
         setTranslations(translationModule.default || translationModule);
       } catch (error) {
         console.error(`Failed to load translations for ${lang}:`, error);
         // Fallback to English if Urdu translations fail to load
         if (lang !== 'en') {
           const fallbackModule = await import('../translations/en.json');
           setTranslations(fallbackModule.default || fallbackModule);
         }
       }
     };

     const changeLanguage = async (lang: string) => {
       if (['en', 'ur'].includes(lang)) {
         setCurrentLanguage(lang);
         localStorage.setItem('languagePreference', lang);
         await loadTranslations(lang);

         // Apply RTL layout for Urdu
         if (lang === 'ur') {
           document.documentElement.setAttribute('dir', 'rtl');
           document.documentElement.classList.add('rtl-layout');
         } else {
           document.documentElement.setAttribute('dir', 'ltr');
           document.documentElement.classList.remove('rtl-layout');
         }
       }
     };

     const t = (key: string): string => {
       return translations[key] || key;
     };

     const value = {
       currentLanguage,
       availableLanguages: ['en', 'ur'],
       changeLanguage,
       t
     };

     return (
       <LanguageContext.Provider value={value}>
         {children}
       </LanguageContext.Provider>
     );
   };

   export const useLanguage = () => {
     const context = useContext(LanguageContext);
     if (context === undefined) {
       throw new Error('useLanguage must be used within a LanguageProvider');
     }
     return context;
   };
   ```

2. **Create the Custom Hook** (`src/hooks/useLanguage.ts`):
   ```ts
   // This is already implemented in the LanguageContext file
   // The useLanguage hook is exported from there
   ```

3. **Create the Language Toggle Component** (`src/components/LanguageToggle/index.tsx`):
   ```tsx
   import React from 'react';
   import { useLanguage } from '../../contexts/LanguageContext';

   const LanguageToggle: React.FC = () => {
     const { currentLanguage, availableLanguages, changeLanguage } = useLanguage();

     const toggleLanguage = () => {
       const newLanguage = currentLanguage === 'en' ? 'ur' : 'en';
       changeLanguage(newLanguage);
     };

     return (
       <button
         onClick={toggleLanguage}
         className="language-toggle-button"
         aria-label={`Switch to ${currentLanguage === 'en' ? 'Urdu' : 'English'}`}
       >
         {currentLanguage === 'en' ? '🇺🇸 ENG' : '🇵🇰 اردو'}
       </button>
     );
   };

   export default LanguageToggle;
   ```

4. **Create Translation Files**:

   `src/translations/en.json`:
   ```json
   {
     "welcome": "Welcome",
     "about": "About",
     "book": "Book",
     "docs": "Documentation",
     "toggleLanguage": "Switch Language"
   }
   ```

   `src/translations/ur.json`:
   ```json
   {
     "welcome": "خوش آمدید",
     "about": "متعلق",
     "book": "کتاب",
     "docs": "دستاویزات",
     "toggleLanguage": "زبان تبدیل کریں"
   }
   ```

5. **Create RTL CSS** (`src/css/rtl.css`):
   ```css
   .rtl-layout {
     direction: rtl;
   }

   .rtl-layout .navbar {
     text-align: right;
   }

   .rtl-layout .container {
     text-align: right;
   }

   .rtl-layout .menu {
     text-align: right;
   }

   /* Additional RTL-specific styles */
   .rtl-layout .pagination {
     direction: rtl;
   }

   .rtl-layout .sidebar {
     direction: rtl;
   }
   ```

## Integration with Docusaurus

1. **Wrap your application with LanguageProvider** in `src/theme/Layout/index.tsx` or update `docusaurus.config.js`:
   ```js
   import React from 'react';
   import Layout from '@theme-original/Layout';
   import { LanguageProvider } from '../contexts/LanguageContext';

   export default function LayoutWrapper(props) {
     return (
       <LanguageProvider>
         <Layout {...props} />
       </LanguageProvider>
     );
   }
   ```

2. **Add the Language Toggle to the Navbar** in `docusaurus.config.js`:
   ```js
   module.exports = {
     themeConfig: {
       navbar: {
         items: [
           // ... other navbar items
           {
             type: 'custom-language-toggle',
             position: 'right',
           },
         ],
       },
     },
   };
   ```

## Testing

1. **Verify default language is English**
2. **Test language toggle functionality**
3. **Verify language preference persists across page reloads**
4. **Test RTL layout for Urdu**
5. **Verify code blocks remain in English**