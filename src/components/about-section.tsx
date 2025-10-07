"use client";

import SectionWrapper from "./section-wrapper";
import useTranslation from "@/hooks/use-translation";
import { Badge } from "./ui/badge";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Globe, Code2, Database, Wrench } from "lucide-react";

const AboutSection = () => {
    const { about } = useTranslation();
    const profileImage = PlaceHolderImages.find(img => img.id === 'profile-picture');

    const skillCategories = [
        { title: about.techFrontend, skills: about.techFrontendSkills, icon: <Code2 className="h-5 w-5 mr-2" /> },
        { title: about.techBackend, skills: about.techBackendSkills, icon: <Code2 className="h-5 w-5 mr-2" /> },
        { title: about.techDb, skills: about.techDbSkills, icon: <Database className="h-5 w-5 mr-2" /> },
        { title: about.techTools, skills: about.techToolsSkills, icon: <Wrench className="h-5 w-5 mr-2" /> },
    ];

    return (
        <SectionWrapper id="about">
            <h2 className="text-4xl font-headline text-center mb-12">{about.title}</h2>
            <div className="grid md:grid-cols-3 gap-12 items-center">
                <div className="md:col-span-1 flex justify-center">
                    {profileImage && (
                        <Image
                            src={profileImage.imageUrl}
                            alt={profileImage.description}
                            data-ai-hint={profileImage.imageHint}
                            width={280}
                            height={280}
                            className="rounded-full object-cover aspect-square border-4 border-primary/20 shadow-lg"
                        />
                    )}
                </div>
                <div className="md:col-span-2 space-y-6 text-lg text-foreground/90">
                    <p>{about.p1}</p>
                    <p>{about.p2}</p>
                </div>
            </div>

            <div className="mt-16">
                <h3 className="text-3xl font-headline text-center mb-10">{about.techTitle}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map(category => (
                        <Card key={category.title} className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <CardTitle className="flex items-center text-xl font-headline">{category.icon}{category.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {category.skills.map(skill => (
                                    <Badge key={skill} variant="secondary" className="text-sm">{skill}</Badge>
                                ))}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
            
            <div className="mt-16">
                <h3 className="text-3xl font-headline text-center mb-8">{about.languagesTitle}</h3>
                <div className="max-w-md mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
                    <Card>
                        <CardHeader>
                             <CardTitle className="text-xl font-headline flex items-center justify-center gap-2"><Globe className="h-5 w-5" />{about.spanish}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{about.spanishLevel}</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="text-xl font-headline flex items-center justify-center gap-2"><Globe className="h-5 w-5" />{about.english}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{about.englishLevel}</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default AboutSection;
