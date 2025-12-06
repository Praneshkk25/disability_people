'use client';

import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';
import { ReactNode, useEffect } from 'react';

export function I18nProvider({ children }: { children: ReactNode }) {
    useEffect(() => {
        // Client-side only language detection to avoid hydration mismatch
        const detectLanguage = () => {
            const savedLang = localStorage.getItem('i18nextLng');
            if (savedLang) {
                i18n.changeLanguage(savedLang);
            } else {
                const browserLang = navigator.language.split('-')[0];
                const supportedLangs = ['en', 'hi', 'ta', 'te', 'kn', 'ml'];
                if (supportedLangs.includes(browserLang)) {
                    i18n.changeLanguage(browserLang);
                }
            }
        };

        detectLanguage();
    }, []);

    return (
        <I18nextProvider i18n={i18n}>
            {children}
        </I18nextProvider>
    );
}
