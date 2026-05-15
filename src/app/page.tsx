
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Shield, Cpu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-tech');

  return (
    <div className="container mx-auto px-4">
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center py-20 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10"></div>
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-medium text-primary mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <Cpu size={14} />
          <span>Innovating the Digital Frontier</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-headline font-bold mb-6 max-w-4xl tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
          Engineering the Next Generation of <span className="text-accent">Scalable Systems.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700">
          Building resilient architectures and intuitive experiences through precise technical craftsmanship and innovative problem solving.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-12 duration-700">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">
            <Link href="/projects">
              View Projects <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/10 hover:bg-white/5">
            <Link href="/contact">Get In Touch</Link>
          </Button>
        </div>

        {heroImage && (
          <div className="mt-20 w-full max-w-5xl rounded-2xl overflow-hidden border border-white/5 shadow-2xl animate-in fade-in zoom-in duration-1000">
            <Image 
              src={heroImage.imageUrl} 
              alt={heroImage.description} 
              width={1200} 
              height={800} 
              className="w-full object-cover aspect-[16/9]"
              data-ai-hint={heroImage.imageHint}
            />
          </div>
        )}
      </section>

      <section className="py-24 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="p-8 rounded-2xl glass-card">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
            <Code size={24} />
          </div>
          <h3 className="text-xl font-headline font-bold mb-4">Clean Architecture</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Prioritizing maintainability and scalability through strict adherence to design patterns and robust testing frameworks.
          </p>
        </div>
        
        <div className="p-8 rounded-2xl glass-card">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
            <Cpu size={24} />
          </div>
          <h3 className="text-xl font-headline font-bold mb-4">Performance First</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Optimizing every millisecond of the critical path to ensure lighting fast interactions and efficient resource usage.
          </p>
        </div>

        <div className="p-8 rounded-2xl glass-card">
          <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500 mb-6">
            <Shield size={24} />
          </div>
          <h3 className="text-xl font-headline font-bold mb-4">Security Minded</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Implementing industry-standard security protocols to protect data integrity and user privacy at every layer.
          </p>
        </div>
      </section>
    </div>
  );
}
