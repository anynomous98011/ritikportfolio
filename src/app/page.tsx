import { Section } from '@/components/section-wrapper';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Projects } from '@/components/sections/projects';
import { Education } from '@/components/sections/education';
import { Skills } from '@/components/sections/skills';
import { Certifications } from '@/components/sections/certifications';

export default function Home() {
  return (
    <main>
      <Hero />
      <Section id="about">
        <About />
      </Section>
      <Section id="projects">
        <Projects />
      </Section>
      <Section id="education">
        <Education />
      </Section>
      <Section id="skills">
        <Skills />
      </Section>
      <Section>
        <Certifications />
      </Section>
    </main>
  );
}
