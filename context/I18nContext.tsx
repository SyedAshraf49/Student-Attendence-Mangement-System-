import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type Language = 'en' | 'ta' | 'te' | 'ml';

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, ...args: any[]) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

// Helper to access nested keys like 'login.title'
const getTranslation = (langFile: object, key: string): string | undefined => {
  return key.split('.').reduce((obj, k) => (obj as any)?.[k], langFile);
};

export const I18nProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [translations, setTranslations] = useState<Record<Language, any> | null>(null);

  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) || 'en';
  });

  useEffect(() => {
    const fetchTranslations = async () => {
        try {
            const [enResponse, taResponse, teResponse, mlResponse] = await Promise.all([
                fetch('/locales/en.json'),
                fetch('/locales/ta.json'),
                fetch('/locales/te.json'),
                fetch('/locales/ml.json')
            ]);
            
            if (!enResponse.ok || !taResponse.ok || !teResponse.ok || !mlResponse.ok) {
                throw new Error('Failed to fetch one or more translation files');
            }

            const [enData, taData, teData, mlData] = await Promise.all([
                enResponse.json(),
                taResponse.json(),
                teResponse.json(),
                mlResponse.json()
            ]);

            setTranslations({ en: enData, ta: taData, te: teData, ml: mlData });
        } catch (error) {
            console.error("Failed to load translation files:", error);
            // Set empty translations to prevent a hard crash, text will appear as keys
            setTranslations({ en: {}, ta: {}, te: {}, ml: {} });
        }
    };
    fetchTranslations();
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string, ...args: any[]): string => {
    if (!translations) {
        return key; // Return key if translations are not loaded yet
    }

    const langFile = translations[language] || translations['en'];
    let translation = getTranslation(langFile, key) || key;
    
    // Simple placeholder replacement, e.g., t('key', 'value') replaces {0}
    if (args.length > 0) {
      args.forEach((arg, index) => {
        translation = translation.replace(new RegExp(`\\{${index}\\}`, 'g'), arg);
      });
    }

    return translation;
  };

  // Do not render the rest of the app until translations are loaded
  if (!translations) {
    return null;
  }

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};