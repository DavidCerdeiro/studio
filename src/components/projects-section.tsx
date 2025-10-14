"use client";

import SectionWrapper from "./section-wrapper";
import useTranslation from "@/hooks/use-translation";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
// Importa el nuevo icono para el enlace de la demo
import { Github, ExternalLink } from "lucide-react";

const ProjectsSection = () => {
    const { projects } = useTranslation();

    // Reestructuramos los datos para que sean más fáciles de mapear.
    // Cada objeto ahora tiene sus propios enlaces de código y demo.
    const projectData = [
        { 
            name: projects.p1_name, 
            desc: projects.p1_desc, 
            tech: projects.p1_tech, 
            codeLink: projects.c1_link, 
            demoLink: projects.demo1_link 
        },
        { 
            name: projects.p2_name, 
            desc: projects.p2_desc, 
            tech: projects.p2_tech, 
            codeLink: projects.c2_link, 
            demoLink: projects.demo2_link 
        },
        { 
            name: projects.p3_name, 
            desc: projects.p3_desc, 
            tech: projects.p3_tech, 
            codeLink: projects.c3_link, 
            demoLink: projects.demo3_link 
        },
    ];

    return (
        <SectionWrapper id="projects" className="bg-card">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-headline">{projects.title}</h2>
                <p className="mt-2 text-lg text-muted-foreground">{projects.subtitle}</p>
            </div>
            <div className="grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {projectData.map((project, index) => (
                    <Card key={index} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">{project.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <CardDescription className="mb-4 text-base">{project.desc}</CardDescription>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map(tech => (
                                    <Badge key={tech} variant="outline">{tech}</Badge>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter>
                            {/* Usamos un div con flex para alinear los botones */}
                            <div className="flex w-full gap-4">
                                {/* Botón para el código (siempre visible) */}
                                <Button asChild variant="secondary" className="w-full">
                                    <Link href={project.codeLink} target="_blank" rel="noopener noreferrer">
                                        <Github className="mr-2 h-4 w-4" />
                                        {projects.githubLink}
                                    </Link>
                                </Button>

                                {/* Botón para la demo (solo si demoLink existe) */}
                                {project.demoLink && (
                                    <Button asChild className="w-full">
                                        <Link href={project.demoLink} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="mr-2 h-4 w-4" />
                                            {projects.demoLink}
                                        </Link>
                                    </Button>
                                )}
                            </div>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default ProjectsSection;