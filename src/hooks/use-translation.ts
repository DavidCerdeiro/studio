"use client";

import { useContext } from 'react';
import { LanguageContext } from '@/contexts/language-context';
import { type Translations } from '@/lib/translations';

const useTranslation = (): Translations => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context.translations;
};

export default useTranslation;
