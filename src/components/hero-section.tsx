"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/section-wrapper";
import useTranslation from "@/hooks/use-translation";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
    const { hero } = useTranslation();

    return (
        <SectionWrapper id="home" className="relative min-h-[calc(100vh-5rem)] flex items-center bg-card">
            <div className="w-full text-center md:text-left">
                <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl !leading-tight tracking-tighter">
                    {hero.greeting}
                </h1>
                <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl text-primary font-semibold">
                    {hero.title}
                </h2>
                <p className="mt-2 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto md:mx-0">
                    {hero.subtitle}
                </p>
                <p className="mt-6 text-base md:text-lg text-foreground max-w-3xl mx-auto md:mx-0">
                    {hero.paragraph}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <Link href="#projects" passHref>
                        <Button size="lg" className="w-full sm:w-auto text-base">
                            {hero.ctaProjects}
                            <ArrowDown className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                    <Link href="#contact" passHref>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto text-base">
                            {hero.ctaContact}
                        </Button>
                    </Link>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default HeroSection;
