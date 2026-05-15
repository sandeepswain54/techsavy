
import BioRefiner from "@/components/ai/BioRefiner";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

export default function About() {
  const avatar = PlaceHolderImages.find(img => img.id === 'avatar');

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">About Me</h1>
          <p className="text-accent font-medium tracking-wide uppercase text-sm">Professional Journey & Narrative</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="md:col-span-1">
            {avatar && (
              <div className="rounded-2xl overflow-hidden aspect-square border-2 border-primary/20 shadow-xl shadow-primary/10 mb-6">
                <Image 
                  src={avatar.imageUrl} 
                  alt="Professional Avatar" 
                  width={400} 
                  height={400} 
                  className="object-cover w-full h-full"
                  data-ai-hint="professional headshot"
                />
              </div>
            )}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Location:</span>
                <span className="font-medium">San Francisco, CA</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Experience:</span>
                <span className="font-medium">8+ Years</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Focus:</span>
                <span className="font-medium">Full-Stack Architecture</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <h2 className="text-2xl font-headline font-bold text-primary">Mission & Values</h2>
            <p className="text-muted-foreground leading-relaxed">
              I am a passionate software engineer dedicated to building high-quality, scalable digital products. 
              With nearly a decade of experience across various industries, I specialize in bridging the gap between 
              complex technical requirements and intuitive user experiences.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My approach is centered on "Technical Empathy"—understanding not just the code, but the impact that code has 
              on the people who interact with it. I thrive in collaborative environments where pushing the boundaries 
              of what's possible is part of the daily routine.
            </p>
            
            <div className="pt-4">
              <h3 className="text-lg font-headline font-bold mb-4">Primary Philosophy</h3>
              <ul className="grid grid-cols-2 gap-3">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  User-Centric Design
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  Test-Driven Development
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  Modular Scalability
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  Ethical AI Integration
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-white/5 pt-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-headline font-bold">Elevator Pitch Generator</h2>
            <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">AI POWERED</Badge>
          </div>
          <p className="text-muted-foreground mb-8">
            Need a professional summary for a proposal or LinkedIn? Use my custom AI tool trained on my specific projects and skills.
          </p>
          <BioRefiner />
        </section>
      </div>
    </div>
  );
}
