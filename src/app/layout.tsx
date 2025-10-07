import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

// This object will be used for the initial server-rendered metadata.
// Client-side updates will be handled by the LanguageProvider.
export const metadata: Metadata = {
  title: "David Cerdeiro - Desarrollador de Software | Portfolio",
  description:
    "Portfolio de David Cerdeiro, Ingeniero Informático recién graduado especializado en Java, Python, Angular y React. Descubre mis proyectos y contáctame para tu próximo proyecto.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:wght@400;700&family=Belleza&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
