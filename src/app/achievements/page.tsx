
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Award, ShieldCheck, Trophy, Globe } from "lucide-react";

export default function Achievements() {
  const milestones = [
    { 
      title: "AWS Certified Solutions Architect", 
      issuer: "Amazon Web Services", 
      date: "2023", 
      type: "Certification",
      id: "C-001" 
    },
    { 
      title: "Top Contributor: OpenSource React Hooks", 
      issuer: "GitHub Community", 
      date: "2022", 
      type: "Award",
      id: "A-042" 
    },
    { 
      title: "Professional Scrum Master (PSM I)", 
      issuer: "Scrum.org", 
      date: "2022", 
      type: "Certification",
      id: "C-012" 
    },
    { 
      title: "Best Tech Startup Runner Up", 
      issuer: "TechCrunch Disrupt", 
      date: "2021", 
      type: "Recognition",
      id: "R-992" 
    },
    { 
      title: "Certified Kubernetes Administrator (CKA)", 
      issuer: "Cloud Native Computing Foundation", 
      date: "2020", 
      type: "Certification",
      id: "C-088" 
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">Professional Milestones</h1>
        <p className="text-accent font-medium tracking-wide uppercase text-sm">Certifications & Recognitions</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <div className="p-6 glass-card rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
            <Award size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">12+</div>
            <div className="text-xs text-muted-foreground">Certifications</div>
          </div>
        </div>
        
        <div className="p-6 glass-card rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
            <Trophy size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">4</div>
            <div className="text-xs text-muted-foreground">Industry Awards</div>
          </div>
        </div>

        <div className="p-6 glass-card rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-500">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">99%</div>
            <div className="text-xs text-muted-foreground">Compliance Rating</div>
          </div>
        </div>

        <div className="p-6 glass-card rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500">
            <Globe size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">20+</div>
            <div className="text-xs text-muted-foreground">Global Projects</div>
          </div>
        </div>
      </section>

      <section className="glass-card rounded-2xl overflow-hidden border-white/5">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow>
              <TableHead className="font-headline font-bold">Milestone Title</TableHead>
              <TableHead className="font-headline font-bold">Issuing Organization</TableHead>
              <TableHead className="font-headline font-bold">Type</TableHead>
              <TableHead className="font-headline font-bold">Year</TableHead>
              <TableHead className="font-headline font-bold text-right">Verification ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {milestones.map((milestone) => (
              <TableRow key={milestone.id} className="hover:bg-primary/5 transition-colors group">
                <TableCell className="font-medium group-hover:text-primary transition-colors">
                  {milestone.title}
                </TableCell>
                <TableCell className="text-muted-foreground">{milestone.issuer}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-white/5 font-normal text-[10px]">
                    {milestone.type}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{milestone.date}</TableCell>
                <TableCell className="text-right text-xs font-mono text-muted-foreground/50">
                  {milestone.id}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <section className="mt-20 flex flex-col items-center">
        <p className="text-sm text-muted-foreground mb-8 text-center max-w-lg italic">
          "The pursuit of excellence is not a single achievement but a continuous habit of pushing beyond established boundaries."
        </p>
        <div className="flex gap-4 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Logo placeholders for organizations */}
          <div className="w-20 h-10 bg-white/10 rounded animate-pulse"></div>
          <div className="w-20 h-10 bg-white/10 rounded animate-pulse"></div>
          <div className="w-20 h-10 bg-white/10 rounded animate-pulse"></div>
          <div className="w-20 h-10 bg-white/10 rounded animate-pulse"></div>
        </div>
      </section>
    </div>
  );
}
