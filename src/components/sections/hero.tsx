
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { personalInfo, socialLinks } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';

// explicit public image path for the profile photo
const PROFILE_IMAGE_URL = '/images/profile.jpg';
import { Button } from '@/components/ui/button';
import { Download, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
};


const AnimatedTitles = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % personalInfo.titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-12 w-full max-w-sm sm:max-w-md overflow-hidden">
      <AnimatePresence>
        <motion.h2
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-0 text-2xl sm:text-3xl md:text-4xl font-bold text-primary"
        >
          {personalInfo.titles[index]}
        </motion.h2>
      </AnimatePresence>
    </div>
  );
};

export function Hero() {
  const profileImageUrl = placeholderImages.profile.imageUrl;

  return (
    <section className="relative w-full flex items-center justify-center text-center overflow-hidden pt-32 pb-24">
      <div className="container mx-auto px-4 z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
          className="relative mb-8"
        >
          {profileImageUrl && (
            <Image
              src={profileImageUrl}
              alt={`${personalInfo.name} profile`}
              width={160}
              height={200}
              className="rounded-[50%] object-cover border-4 border-primary shadow-lg"
              style={{ boxShadow: '0 0 25px hsl(var(--primary) / 0.5)' }}
            />
          )}
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-headline"
        >
          {personalInfo.name}
        </motion.h1>

        <div className="mt-4">
            <AnimatedTitles />
        </div>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          B.Tech CSE Graduate specializing in building exceptional digital experiences.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Button asChild size="lg" className="glow-on-hover">
            <a href={personalInfo.resumeUrl} download>
              Download CV <Download className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="glow-on-hover">
            <Link href="#contact">Contact Me</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-8 flex space-x-4"
        >
          {socialLinks.slice(0, 2).map((social) => {
            const IconComponent = iconMap[social.icon as keyof typeof iconMap];
            return (
              <Button key={social.name} variant="ghost" size="icon" asChild className="hover:text-primary transition-colors">
                <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                  {IconComponent && <IconComponent className="h-6 w-6" />}
                </a>
              </Button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
