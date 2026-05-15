
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Loader2, Copy, Check } from "lucide-react";
import { refineProfessionalBio } from "@/ai/flows/ai-professional-bio-refiner";
import { PROJECTS_DATA, SKILLS_DATA } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";

export default function BioRefiner() {
  const [pitch, setPitch] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleRefine = async () => {
    setLoading(true);
    try {
      const result = await refineProfessionalBio({
        projectDescriptions: PROJECTS_DATA,
        skills: SKILLS_DATA,
      });
      setPitch(result.elevatorPitch);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate bio. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pitch);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="glass-card mt-8 overflow-hidden">
      <CardHeader className="bg-primary/5">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Sparkles size={18} />
              AI Bio Refiner
            </CardTitle>
            <CardDescription>
              Analyze your project history and skills to generate a tailored elevator pitch.
            </CardDescription>
          </div>
          <Button 
            onClick={handleRefine} 
            disabled={loading}
            className="bg-primary hover:bg-primary/80 transition-all shadow-lg shadow-primary/20"
          >
            {loading ? <Loader2 className="animate-spin mr-2" size={16} /> : <Sparkles className="mr-2" size={16} />}
            {pitch ? "Regenerate" : "Generate Pitch"}
          </Button>
        </div>
      </CardHeader>
      {pitch && (
        <CardContent className="pt-6 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="relative group">
            <div className="p-4 rounded-lg bg-background/50 border border-white/5 text-sm leading-relaxed italic text-muted-foreground">
              "{pitch}"
            </div>
            <button
              onClick={copyToClipboard}
              className="absolute top-2 right-2 p-2 rounded-md bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/10"
              title="Copy to clipboard"
            >
              {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
            </button>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
