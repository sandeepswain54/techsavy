
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      toast({
        title: "Inquiry Received",
        description: "Thank you for your message. I'll get back to you within 24 hours.",
      });
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <header className="mb-16 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">Let's Connect</h1>
        <p className="text-accent font-medium tracking-wide uppercase text-sm mb-6">Inquiry Portal</p>
        <p className="text-muted-foreground leading-relaxed">
          Have a project in mind or want to discuss technical strategy? 
          Drop a message below and I'll respond as soon as I can.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <aside className="lg:col-span-2 space-y-8">
          <Card className="glass-card p-6 border-white/5">
            <CardContent className="p-0 space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-sm mb-1">Email Inquiry</h4>
                  <p className="text-sm text-muted-foreground">hello@techsavvy.pro</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-sm mb-1">Secure Line</h4>
                  <p className="text-sm text-muted-foreground">+1 (555) 902-3004</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center text-green-500 flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-sm mb-1">Global HQ</h4>
                  <p className="text-sm text-muted-foreground">Remote First | San Francisco, CA</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
            <h4 className="font-headline font-bold text-sm mb-4">Availability Schedule</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Mon - Fri</span>
                <span className="text-accent">9:00 AM - 6:00 PM PST</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Sat - Sun</span>
                <span className="text-orange-400 italic">Emergency Support Only</span>
              </div>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-3">
          {isSent ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 glass-card rounded-2xl border-primary/20">
              <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-2xl font-headline font-bold mb-4">Transmission Successful</h2>
              <p className="text-muted-foreground mb-8">
                Your message has been encrypted and sent to my inbox. 
                I will review your details and reach out shortly.
              </p>
              <Button onClick={() => setIsSent(false)} variant="outline">Send Another Message</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl border-white/5 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Identity</Label>
                  <Input id="name" placeholder="John Doe" required className="bg-background/50 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Return Email Address</Label>
                  <Input id="email" type="email" placeholder="john@company.com" required className="bg-background/50 border-white/10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Inquiry Categorization</Label>
                <Input id="subject" placeholder="Project Consultation / Architecture Audit" required className="bg-background/50 border-white/10" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Communication Payload</Label>
                <Textarea id="message" placeholder="Provide context regarding your technical requirements..." required className="bg-background/50 border-white/10 min-h-[150px]" />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-white h-12">
                {isSubmitting ? "Encrypting & Sending..." : (
                  <>
                    <Send size={18} className="mr-2" /> Dispatch Inquiry
                  </>
                )}
              </Button>
              
              <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest">
                Protected by industry-standard encryption protocols
              </p>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
