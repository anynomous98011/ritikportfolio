"use client";

import Image from 'next/image';
import { mainProject } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { SectionTitle } from '@/components/section-title';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Github, ExternalLink, Newspaper } from 'lucide-react';

export function Projects() {
  const projectImage = placeholderImages[mainProject.imagePlaceholderId];

  return (
    <>
      <SectionTitle title="Projects" subtitle="Showcasing my latest work and projects" />
      <Card className="glass-card overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="p-6 md:p-8">
            <h3 className="text-3xl font-bold mb-2">{mainProject.title}</h3>
            <div className="flex flex-wrap gap-2 my-4">
              {mainProject.techStack.map(tech => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
              ))}
            </div>
            <p className="text-muted-foreground mb-6">{mainProject.description}</p>
            <div className="flex gap-4">
              <Button asChild className="glow-on-hover">
                <a href={mainProject.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live Demo <ExternalLink className="ml-2 h-4 w-4"/>
                </a>
              </Button>
              <Button asChild variant="outline" className="glow-on-hover">
                <a href={mainProject.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub <Github className="ml-2 h-4 w-4"/>
                </a>
              </Button>
            </div>
          </div>
          <div className="relative min-h-[300px]">
            {projectImage && (
              <Image
                src={projectImage.imageUrl}
                alt={projectImage.description}
                data-ai-hint={projectImage.imageHint}
                fill
                className="object-cover"
              />
            )}
          </div>
        </div>
      </Card>
      
      <div className="mt-16">
        <Tabs defaultValue="case-study">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-1">
            <TabsTrigger value="case-study"><Newspaper className="mr-2 h-4 w-4"/>Case Study</TabsTrigger>
          </TabsList>
          <TabsContent value="case-study" className="mt-6">
            <Card className="glass-card p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-4">{mainProject.caseStudy.title}</h3>
              <div className="space-y-4 text-muted-foreground">
                <div><h4 className="font-semibold text-foreground">Workflow</h4><p>{mainProject.caseStudy.workflow}</p></div>
                <div><h4 className="font-semibold text-foreground">Architecture</h4><p>{mainProject.caseStudy.architecture}</p></div>
                <div><h4 className="font-semibold text-foreground">Challenges Solved</h4><p>{mainProject.caseStudy.challenges}</p></div>
                <div><h4 className="font-semibold text-foreground">Future Upgrades</h4><p>{mainProject.caseStudy.futureUpgrades}</p></div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
