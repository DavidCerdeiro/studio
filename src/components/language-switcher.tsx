"use client";

import { useContext } from 'react';
import { LanguageContext } from '@/contexts/language-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Language } from '@/lib/translations';

const LanguageSwitcher = () => {
    const context = useContext(LanguageContext);

    if (!context) {
        return null;
    }

    const { language, setLanguage } = context;

    const handleLanguageChange = (lang: Language) => {
        setLanguage(lang);
    };

    return (
        <div className="flex items-center gap-1">
            <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLanguageChange('es')}
                className={cn("font-bold", language === 'es' ? 'text-primary-foreground bg-primary/80' : 'text-muted-foreground')}
            >
                ES
            </Button>
            <span className="text-muted-foreground">/</span>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLanguageChange('en')}
                className={cn("font-bold", language === 'en' ? 'text-primary-foreground bg-primary/80' : 'text-muted-foreground')}
            >
                EN
            </Button>
        </div>
    );
};

export default LanguageSwitcher;
