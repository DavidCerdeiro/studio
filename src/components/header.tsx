"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LanguageSwitcher from './language-switcher';
import useTranslation from '@/hooks/use-translation';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';

const Header = () => {
    const { nav } = useTranslation();
    const [activeSection, setActiveSection] = useState('home');
    const [isScrolled, setIsScrolled] = useState(false);

    const navLinks = [
        { id: 'home', label: nav.home },
        { id: 'about', label: nav.about },
        { id: 'projects', label: nav.projects },
        { id: 'experience', label: nav.experience },
        { id: 'contact', label: nav.contact },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
            
            const sections = navLinks.map(link => document.getElementById(link.id));
            let currentSection = 'home';

            for (const section of sections) {
                if (section) {
                    const sectionTop = section.offsetTop - 100;
                    if (window.scrollY >= sectionTop) {
                        currentSection = section.id;
                    }
                }
            }
            setActiveSection(currentSection);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [navLinks]);

    const NavItems = ({ isMobile = false }: { isMobile?: boolean }) => (
        <nav className={cn(isMobile ? 'flex flex-col items-start gap-4 p-4' : 'hidden md:flex items-center gap-1')}>
            {navLinks.map((link) => (
                isMobile ? (
                    <SheetClose asChild key={link.id}>
                        <Link href={`#${link.id}`} passHref>
                            <Button
                                variant="ghost"
                                className={cn(
                                    "w-full justify-start text-lg",
                                    activeSection === link.id ? 'font-bold text-primary' : ''
                                )}
                            >
                                {link.label}
                            </Button>
                        </Link>
                    </SheetClose>
                ) : (
                    <Link href={`#${link.id}`} passHref key={link.id}>
                        <Button
                            variant="ghost"
                            className={cn(
                                'transition-all duration-300',
                                activeSection === link.id
                                    ? 'text-primary-foreground bg-primary/90'
                                    : 'text-foreground/80 hover:text-foreground'
                            )}
                        >
                            {link.label}
                        </Button>
                    </Link>
                )
            ))}
        </nav>
    );

    return (
        <header className={cn(
            'sticky top-0 z-50 w-full transition-all duration-300',
            isScrolled ? 'bg-background/80 backdrop-blur-sm shadow-md' : 'bg-transparent'
        )}>
            <div className="container flex h-20 items-center justify-between">
                <Link href="#home" className="flex items-center gap-2" aria-label="Homepage">
                    <Code className="h-8 w-8 text-primary" />
                    <span className="font-headline text-2xl font-bold">David Cerdeiro</span>
                </Link>

                <div className="hidden md:flex items-center gap-4">
                    <NavItems />
                    <LanguageSwitcher />
                </div>

                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                             <div className="flex flex-col h-full">
                                <div className="p-4 border-b">
                                    <LanguageSwitcher />
                                </div>
                                <NavItems isMobile />
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
};

export default Header;
