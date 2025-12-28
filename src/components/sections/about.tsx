import { personalInfo, hobbies } from '@/lib/data';
import { SectionTitle } from '@/components/section-title';
import { Card, CardContent } from '@/components/ui/card';

export function About() {
  return (
    <>
      <SectionTitle>About Me</SectionTitle>
      <div className="grid md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-2">
          <Card className="glass-card p-6 md:p-8">
            <CardContent className="p-0">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {personalInfo.about}
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-center md:text-left">Hobbies</h3>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            {hobbies.map((hobby) => (
              <Card key={hobby.name} className="glass-card p-4 flex flex-col items-center justify-center gap-2 glow-on-hover w-24">
                <hobby.icon className="h-10 w-10 text-primary" />
                <span className="font-medium text-xs text-center">{hobby.name}</span>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
