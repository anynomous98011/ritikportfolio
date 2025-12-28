import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import ParticlesBackground from '@/components/particles-background';

export const metadata: Metadata = {
  title: "Ritik's 3D Portfolio",
  description: "The modern, elegant 3D portfolio of Ritik Kumar, a Web Developer.",
  keywords: "Ritik Kumar, Portfolio, Web Developer, React, Next.js, 3D, CSE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-background text-foreground antialiased">
        <ParticlesBackground />
        <Header />
        <div className="relative z-10">
          {children}
        </div>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
