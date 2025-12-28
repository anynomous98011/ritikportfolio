import {
  Code,
  Cloud,
  BrainCircuit,
  Database,
  GitGraph,
  Container,
  Terminal,
  Presentation,
  ShieldCheck,
  type LucideIcon,
  BookOpen,
  Gamepad2,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Paintbrush,
  Server,
  Star,
  Swords,
  Disc,
  Puzzle,
  Users,
  Trophy
} from 'lucide-react';

export const personalInfo = {
  name: "Ritik Kumar",
  titles: ["Web Developer", "Tech Enthusiast"],
  email: "ritik7808062@gmail.com",
  phone: "8877442205",
  github: "https://github.com/anynomous98011",
  linkedin: "https://www.linkedin.com/in/ritik-kumar-102b86266",
  resumeUrl: "/Ritik_Kumar_Resume.pdf", // Placeholder, create a dummy PDF if needed
  about: "A passionate B.Tech CSE graduate with a knack for building modern, responsive, and user-friendly web applications. I thrive on the challenge of solving complex problems and continuously expanding my skillset to stay at the forefront of technology. From architecting scalable back-end systems to crafting beautiful and intuitive user interfaces, I'm driven by a desire to create digital experiences that are both efficient and elegant. I'm always eager to learn, collaborate, and contribute to innovative projects that push the boundaries of what's possible on the web."
};

export const socialLinks = [
  { name: 'GitHub', icon: Github, url: personalInfo.github },
  { name: 'LinkedIn', icon: Linkedin, url: personalInfo.linkedin },
  { name: 'Email', icon: Mail, url: `mailto:${personalInfo.email}` },
  { name: 'Phone', icon: Phone, url: `tel:${personalInfo.phone}` },
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export type Skill = {
  name: string;
  icon: LucideIcon;
};

export const skills: Skill[] = [
  { name: "HTML", icon: Code },
  { name: "CSS", icon: Code },
  { name: "JavaScript", icon: Code },
  { name: "Python", icon: Code },
  { name: "React", icon: Code },
  { name: "Next.js", icon: Code },
  { name: "Node.js", icon: Server },
  { name: "NestJS", icon: Database },
  { name: "AI/ML", icon: BrainCircuit },
  { name: "Figma", icon: Paintbrush },
  { name: "GitHub", icon: GitGraph },
  { name: "Docker", icon: Container },
  { name: "Linux", icon: Terminal },
  { name: "Jenkins", icon: Cloud },
  { name: "Grafana", icon: Presentation },
  { name: "Ethical Hacking", icon: ShieldCheck },
];

export const education = {
  degree: "Bachelor of Technology in Computer Science Engineering",
  institution: "Vivekananda Global University",
  years: "2022-2026",
  description: "Focused on core computer science fundamentals, software development, algorithms, and artificial intelligence. Engaged in various projects and collaborative learning."
};

export const mainProject = {
  title: "CVC – Content Value Creator",
  description: "A web app that helps content creators generate titles, hashtags, and descriptions for their content. Simply provide details about your content, and let the tool handle the creative heavy lifting.",
  liveUrl: "https://cvc-amber.vercel.app",
  githubUrl: "https://github.com/anynomous98011/CVC",
  techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
  imagePlaceholderId: "cvc_project",
  caseStudy: {
    title: "Case Study: CVC – Smart Content Generator",
    workflow: "The user inputs basic details about their video or post. The backend processes this input and generates multiple suggestions for titles, descriptions, and hashtags which are then shown to the user.",
    architecture: "A serverless architecture using Next.js on Vercel, providing a seamless and scalable backend without managing dedicated servers.",
    challenges: "One major challenge was designing a responsive and intuitive UI that could handle and present the generated content in a user-friendly manner.",
    futureUpgrades: "Future plans include adding support for more languages and providing analytics on which content formats perform best."
  }
};

export const certifications = {
  coursera: [
    { name: "Visual Elements of User Interface Design", icon: Star },
    { name: "Excel Basics for Data Analysis", icon: Star },
    { name: "Data Visualization & Dashboards", icon: Star },
    { name: "Introduction to Data Analytics", icon: Star },
    { name: "Prompt Engineering for ChatGPT", icon: Star },
    { name: "AI For Everyone", icon: Star },
  ],
  other: [
    { name: "Learn Figma", icon: Star },
    { name: "WordPress Website", icon: Star },
    { name: "YouTube SEO 2025", icon: Star },
    { name: "Ethical Hacking", icon: Star },
    { name: "Make AI Tools with OpenAI API", icon: Star },
    { name: "Figma UI/UX Projects", icon: Star },
    { name: "Figma 2025 Advanced", icon: Star },
    { name: "Modern API with NestJS & MongoDB", icon: Star },
  ],
};

export const hobbies = [
  { name: "Gaming", icon: Gamepad2 },
  { name: "Reading", icon: BookOpen },
  { name: 'Cricket', icon: Trophy },
  { name: 'Badminton', icon: Swords },
  { name: 'Football', icon: Disc },
  { name: 'Chess', icon: Puzzle },
  { name: 'Kabaddi', icon: Users },
];
