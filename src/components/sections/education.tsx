import { education } from '@/lib/data';
import { SectionTitle } from '@/components/section-title';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

export function Education() {
  return (
    <>
      <SectionTitle>Education</SectionTitle>
      <div className="max-w-3xl mx-auto">
        <Card className="glass-card glow-on-hover">
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full mb-4">
              <GraduationCap className="h-10 w-10" />
            </div>
            <CardTitle className="text-2xl">{education.degree}</CardTitle>
            <CardDescription className="text-primary font-semibold">{education.institution}</CardDescription>
            <p className="text-sm text-muted-foreground">{education.years}</p>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground">{education.description}</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
