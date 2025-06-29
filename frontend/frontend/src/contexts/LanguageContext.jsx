import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const { i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language || 'en');
  const [isRTL, setIsRTL] = useState(false);

  // Language configurations
  const languages = {
    en: { name: 'English', dir: 'ltr', flag: '🇺🇸' },
    hi: { name: 'हिंदी', dir: 'ltr', flag: '🇮🇳' },
    ta: { name: 'தமிழ்', dir: 'ltr', flag: '🇮🇳' }
  };

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    setCurrentLanguage(language);
    
    // Update document direction
    const dir = languages[language]?.dir || 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    setIsRTL(dir === 'rtl');
    
    // Store in localStorage
    localStorage.setItem('i18nextLng', language);
  };

  useEffect(() => {
    // Initialize language and direction
    const savedLanguage = localStorage.getItem('i18nextLng') || 'en';
    const dir = languages[savedLanguage]?.dir || 'ltr';
    
    document.documentElement.dir = dir;
    document.documentElement.lang = savedLanguage;
    setIsRTL(dir === 'rtl');
    setCurrentLanguage(savedLanguage);
  }, []);

  const value = {
    currentLanguage,
    changeLanguage,
    languages,
    isRTL
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}; 