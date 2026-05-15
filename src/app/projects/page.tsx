
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Projects() {
  const projectList = [
    {
      id: "project-1",
      title: "AI-Driven Analytics Dashboard",
      description: "A comprehensive data visualization platform for e-commerce metrics, featuring real-time stream processing and predictive inventory modeling.",
      tags: ["Next.js", "Python", "TensorFlow", "PostgreSQL"],
      link: "#",
      repo: "#"
    },
    {
      id: "project-2",
      title: "Cloud Infrastructure Automator",
      description: "Custom Terraform-based solution for multi-region AWS deployments, including automated failover and secure VPC peering across hybrid environments.",
      tags: ["Terraform", "AWS", "Go", "Docker"],
      link: "#",
      repo: "#"
    },
    {
      id: "project-3",
      title: "Real-time Collaboration Engine",
      description: "High-performance synchronization engine supporting complex document state reconciliation for distributed teams using CRDTs.",
      tags: ["TypeScript", "WebSockets", "Redis", "React"],
      link: "#",
      repo: "#"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">Development Showcase</h1>
        <p className="text-accent font-medium tracking-wide uppercase text-sm">Select Works & Experiments</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectList.map((project) => {
          const img = PlaceHolderImages.find(i => i.id === project.id);
          return (
            <article 
              key={project.id} 
              className="group glass-card rounded-2xl overflow-hidden flex flex-col hover:translate-y-[-4px] transition-all duration-300"
            >
              {img && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image 
                    src={img.imageUrl} 
                    alt={project.title} 
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={img.imageHint}
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              )}
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex gap-2 mb-4 flex-wrap">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="text-[10px] py-0 bg-white/5 border-white/5">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <h3 className="text-xl font-headline font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex gap-4 pt-4 border-t border-white/5">
                  <Button variant="link" className="p-0 h-auto text-xs text-accent hover:text-white transition-colors flex items-center gap-1">
                    <ExternalLink size={14} /> Live Demo
                  </Button>
                  <Button variant="link" className="p-0 h-auto text-xs text-muted-foreground hover:text-white transition-colors flex items-center gap-1">
                    <Github size={14} /> View Code
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section className="mt-24 text-center py-16 px-4 rounded-3xl bg-gradient-to-b from-primary/5 to-transparent border border-white/5">
        <h2 className="text-3xl font-headline font-bold mb-6 tracking-tight">Interested in custom collaboration?</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
          I am always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
          Whether it's a small consultation or a large-scale project, let's talk tech.
        </p>
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10">
          <a href="/contact">Start a Conversation</a>
        </Button>
      </section>
    </div>
  );
}
