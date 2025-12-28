import { skills } from '@/lib/data';
import { SectionTitle } from '@/components/section-title';
import { Card } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function Skills() {
  return (
    <>
      <SectionTitle>My Tech Stack</SectionTitle>
      <TooltipProvider>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill) => (
            <Tooltip key={skill.name}>
              <TooltipTrigger asChild>
                <Card className="glass-card p-4 flex flex-col items-center justify-center gap-3 aspect-square transition-all duration-300 hover:bg-primary/20 hover:-translate-y-2 glow-on-hover">
                  <skill.icon className="h-12 w-12 text-primary" />
                  <span className="font-medium text-center text-sm hidden sm:block">{skill.name}</span>
                </Card>
              </TooltipTrigger>
              <TooltipContent>
                <p>{skill.name}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </>
  );
}
