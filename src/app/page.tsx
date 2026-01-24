import { Hero } from '@/components/sections/hero';
import { Projects } from '@/components/sections/projects';
import { ContactForm } from '@/components/contact-form';
import ParticlesBackground from '@/components/particles-background';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ParticlesBackground />
      <Hero />
      <Projects />
      <ContactForm />
    </main>
  );
}