"use client";

import SectionWrapper from "./section-wrapper";
import useTranslation from "@/hooks/use-translation";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Briefcase, CheckCircle2 } from "lucide-react";

const ExperienceSection = () => {
    const { experience } = useTranslation();

    return (
        <SectionWrapper id="experience">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-headline">{experience.title}</h2>
            </div>
            <div className="max-w-3xl mx-auto">
                <Card className="shadow-lg hover:shadow-primary/20 transition-shadow">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="text-2xl font-headline">{experience.role}</CardTitle>
                                <CardDescription className="text-lg text-primary font-semibold mt-1">
                                    {experience.company}
                                </CardDescription>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-muted-foreground">{experience.date}</p>
                                <Briefcase className="h-8 w-8 text-primary/50 mt-2 ml-auto" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {experience.desc.map((item, index) => (
                                <li key={index} className="flex items-start">
                                    <CheckCircle2 className="h-5 w-5 text-accent-foreground mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-foreground/90">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </SectionWrapper>
    );
};

export default ExperienceSection;
