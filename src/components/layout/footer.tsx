"use client";

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { personalInfo, socialLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/contact-form';
import { SectionTitle } from '@/components/section-title';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative mt-24 sm:mt-32 border-t border-border/50 py-16 sm:py-24 bg-background/50">
      <div className="container mx-auto px-4">
        <SectionTitle>Get In Touch</SectionTitle>
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-lg text-muted-foreground mb-8">
              I'm currently open to new opportunities and collaborations. Feel free to reach out if you have a project in mind, want to connect, or just say hi!
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Button key={social.name} variant="outline" size="icon" asChild className="glow-on-hover">
                  <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
        <div className="mt-24 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <p>Designed and built with passion.</p>
        </div>
      </div>
      <Button
        variant="outline"
        size="icon"
        className="absolute -top-5 right-8 rounded-full glow-on-hover"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp className="h-5 w-5" />
      </Button>
    </footer>
  );
}
