import { certifications } from '@/lib/data';
import { SectionTitle } from '@/components/section-title';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Check } from 'lucide-react';

const CertificationList = ({ title, courses }: { title: string, courses: {name: string, icon: any}[] }) => (
  <Card className="glass-card h-full">
    <CardHeader>
      <CardTitle className="text-xl">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <ul className="space-y-3">
        {courses.map((cert) => (
          <li key={cert.name} className="flex items-center gap-3 text-muted-foreground">
            <Check className="h-5 w-5 text-primary shrink-0" />
            <span>{cert.name}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

export function Certifications() {
  return (
    <>
      <SectionTitle>Certifications & Courses</SectionTitle>
      <div className="grid md:grid-cols-2 gap-8">
        <CertificationList title="Coursera Certificates" courses={certifications.coursera} />
        <CertificationList title="Skill-Improvement Courses" courses={certifications.other} />
      </div>
    </>
  );
}
