"use client";

import SectionWrapper from "./section-wrapper";
import useTranslation from "@/hooks/use-translation";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { submitContactForm } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import Link from "next/link";
import { Form, FormControl, FormField, FormItem, FormMessage } from "./ui/form";
import { useState, useTransition } from "react";

const ContactSection = () => {
    const { contact } = useTranslation();
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();

    const cvFile = contact.cvButton.includes("Descargar")
    ? "/cv/CV-Español.pdf"
    : "/cv/CV-English.pdf";

    const formSchema = z.object({
        name: z.string().min(2, { message: "Name must be at least 2 characters." }),
        email: z.string().email({ message: "Please enter a valid email." }),
        message: z.string().min(10, { message: "Message must be at least 10 characters." }),
    });

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        startTransition(async () => {
            const result = await submitContactForm(values);
            if (result.success) {
                toast({
                    title: "Success!",
                    description: contact.formSuccess,
                    variant: "default",
                });
                form.reset();
            } else {
                toast({
                    title: "Error",
                    description: result.message || contact.formError,
                    variant: "destructive",
                });
            }
        });
    }
    
    const socialLinks = [
        { href: "mailto:davidcergall22@gmail.com", icon: <Mail />, label: "Email" },
        { href: "https://www.linkedin.com/in/david-jes%C3%BAs-cerdeiro-gallardo-0b1123284/", icon: <Linkedin />, label: "LinkedIn" },
        { href: "https://github.com/DavidCerdeiro", icon: <Github />, label: "GitHub" },
    ];

    return (
        <SectionWrapper id="contact" className="bg-card">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-headline">{contact.title}</h2>
                <p className="mt-2 text-lg text-muted-foreground">{contact.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                <Card className="flex flex-col justify-center">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">
                           {contact.formName}, {contact.formEmail}, {contact.formMessage.toLowerCase()}...
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <Label htmlFor="name">{contact.formName}</Label>
                                            <FormControl>
                                                <Input id="name" placeholder="John Doe" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <Label htmlFor="email">{contact.formEmail}</Label>
                                            <FormControl>
                                                <Input id="email" type="email" placeholder="john.doe@example.com" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                        <FormItem>
                                            <Label htmlFor="message">{contact.formMessage}</Label>
                                            <FormControl>
                                                <Textarea id="message" placeholder="Your message here..." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" disabled={isPending} className="w-full">
                                    {isPending ? "Sending..." : contact.formSubmit}
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
                <div className="space-y-8 flex flex-col items-center justify-center text-center">
                    <div>
                        <h3 className="text-2xl font-headline mb-4">O contáctame directamente</h3>
                        <div className="flex justify-center gap-4">
                            {socialLinks.map(link => (
                                <Button key={link.label} variant="outline" size="icon" asChild>
                                    <Link href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                                        {link.icon}
                                    </Link>
                                </Button>
                            ))}
                        </div>
                    </div>
                    <div className="w-full">
                        <Button size="lg" asChild className="w-full max-w-xs mx-auto text-base">
                            <a href={cvFile} download>
                                <Download className="mr-2 h-5 w-5" />
                                {contact.cvButton}
                            </a>
                        </Button>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default ContactSection;
