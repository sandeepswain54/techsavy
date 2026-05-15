
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SKILLS_DATA } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export default function Skills() {
  const skillCategories = [
    { name: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Three.js", "Redux"] },
    { name: "Backend", items: ["Node.js", "Python", "Go", "PostgreSQL", "Redis", "GraphQL"] },
    { name: "DevOps", items: ["AWS", "Docker", "Kubernetes", "CI/CD Pipelines", "Terraform", "Monitoring"] },
    { name: "Specialized", items: ["GenAI", "System Architecture", "Security", "Web3", "Performance Audit"] },
  ];

  const proficiencyData = [
    { tech: "TypeScript", level: "Expert", years: "6", status: "Active" },
    { tech: "React/Next.js", level: "Expert", years: "7", status: "Active" },
    { tech: "Node.js", level: "Advanced", years: "5", status: "Active" },
    { tech: "AWS Cloud", level: "Advanced", years: "4", status: "Active" },
    { tech: "Python/ML", level: "Intermediate", years: "3", status: "Active" },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">Technical Proficiencies</h1>
        <p className="text-accent font-medium tracking-wide uppercase text-sm">Skills & Specialized Knowledge</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {skillCategories.map((category) => (
          <article key={category.name} className="glass-card p-6 rounded-2xl border-white/5 hover:border-primary/20 transition-all">
            <h3 className="text-lg font-headline font-bold text-primary mb-6 border-b border-white/5 pb-2">
              {category.name}
            </h3>
            <ul className="space-y-3">
              {category.items.map((skill) => (
                <li key={skill} className="flex items-center gap-2 group">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent group-hover:scale-150 transition-transform"></div>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{skill}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section>
        <h2 className="text-2xl font-headline font-bold mb-8 flex items-center gap-3">
          Detailed Proficiency Matrix
          <div className="h-px flex-grow bg-white/5"></div>
        </h2>
        
        <div className="glass-card rounded-2xl overflow-hidden border-white/5">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow>
                <TableHead className="font-headline font-bold">Technology</TableHead>
                <TableHead className="font-headline font-bold">Expertise Level</TableHead>
                <TableHead className="font-headline font-bold">Experience (Years)</TableHead>
                <TableHead className="font-headline font-bold">Current Usage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {proficiencyData.map((row) => (
                <TableRow key={row.tech} className="hover:bg-primary/5 transition-colors">
                  <TableCell className="font-medium">{row.tech}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-accent/30 text-accent">
                      {row.level}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{row.years}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-xs">{row.status}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="mt-20 py-12 px-8 rounded-2xl bg-primary/5 border border-primary/10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-2xl font-headline font-bold mb-4">Continuous Learning</h2>
            <p className="text-muted-foreground leading-relaxed">
              Technology moves fast. I dedicate at least 5 hours weekly to exploring new frameworks, 
              attending technical workshops, and contributing to open-source projects. 
              Currently exploring: <span className="text-accent font-medium">Rust for Systems Programming</span> and <span className="text-accent font-medium">Advanced LLM Orchestration</span>.
            </p>
          </div>
          <div className="flex-shrink-0 grid grid-cols-2 gap-4">
            <div className="w-24 h-24 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center p-2 bg-background">
              <span className="text-2xl font-bold text-primary">50+</span>
              <span className="text-[10px] uppercase text-muted-foreground">Repos</span>
            </div>
            <div className="w-24 h-24 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center p-2 bg-background">
              <span className="text-2xl font-bold text-accent">1.2k</span>
              <span className="text-[10px] uppercase text-muted-foreground">Commits</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
