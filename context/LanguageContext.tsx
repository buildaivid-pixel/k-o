import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { UserContext } from './UserContext';

type LanguageContextType = {
    language: 'en' | 'ar';
    setLanguage: (lang: 'en' | 'ar') => void;
};

export const LanguageContext = createContext<LanguageContextType>({
    language: 'en',
    setLanguage: () => {},
});

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { userProfile, updateUserProfile } = useContext(UserContext);
    const { language } = userProfile;

    const setLanguage = (lang: 'en' | 'ar') => {
        updateUserProfile({ language: lang });
    };
    
    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};