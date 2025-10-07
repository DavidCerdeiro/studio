"use client";

import useTranslation from "@/hooks/use-translation";
import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const Footer = () => {
    const { footer } = useTranslation();

    const socialLinks = [
        { href: "mailto:davidcergall22@gmail.com", icon: <Mail />, label: "Email" },
        { href: "https://www.linkedin.com/in/david-jes%C3%BAs-cerdeiro-gallardo-0b1123284/", icon: <Linkedin />, label: "LinkedIn" },
        { href: "https://github.com/DavidCerdeiro", icon: <Github />, label: "GitHub" },
    ];

    return (
        <footer className="bg-muted py-6">
            <div className="container flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground text-center sm:text-left">
                    {footer.text}
                </p>
                <div className="flex gap-2">
                    {socialLinks.map(link => (
                        <Button key={link.label} variant="ghost" size="icon" asChild>
                            <Link href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                                {link.icon}
                            </Link>
                        </Button>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
