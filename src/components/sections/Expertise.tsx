"use client";

import { motion } from "framer-motion";

const skills = {
  "Front-End": ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React"],
  "Back-End": ["Node.js", "PostgreSQL", "Supabase", "Prisma"],
  "AI & Tools": ["OpenAI", "Vercel", "Git", "Docker", "Postman"],
};

const technos = [
  { id: "nextjs", label: "Next.js", url: "https://skillicons.dev/icons?i=nextjs" },
  { id: "ts", label: "TypeScript", url: "https://skillicons.dev/icons?i=ts" },
  { id: "tailwind", label: "Tailwind", url: "https://skillicons.dev/icons?i=tailwind" },
  { id: "nodejs", label: "Node.js", url: "https://skillicons.dev/icons?i=nodejs" },
  { id: "openai", label: "OpenAI", url: "https://api.iconify.design/logos:openai-icon.svg" },
  { id: "supabase", label: "Supabase", url: "https://skillicons.dev/icons?i=supabase" },
  { id: "framer", label: "Framer", url: "https://api.iconify.design/logos:framer.svg" },
  { id: "vercel", label: "Vercel", url: "https://skillicons.dev/icons?i=vercel" },
  { id: "react", label: "React", url: "https://skillicons.dev/icons?i=react" },
  { id: "postgres", label: "Postgres", url: "https://skillicons.dev/icons?i=postgres" },
  { id: "prisma", label: "Prisma", url: "https://skillicons.dev/icons?i=prisma" },
  { id: "git", label: "Git", url: "https://skillicons.dev/icons?i=git" },
  { id: "docker", label: "Docker", url: "https://skillicons.dev/icons?i=docker" }
];




export default function Expertise() {
  return (
    <section id="expertise" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden">
          {/* Header */}
          <div className="text-center mb-16">

            <p className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4">• Developer Stack</p>
            <h2 className="text-4xl md:text-5xl font-bold font-outfit tracking-tight">Technical <span className="text-primary">Expertise</span></h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Logo Carousel/Marquee */}
            <div className="relative group overflow-hidden bg-background/50 border border-border/50 rounded-[40px] p-12">
              <div className="absolute inset-0 bg-primary/5 blur-3xl -z-10" />
              
              <div className="grid grid-cols-3 gap-8">
                {technos.map((tech, i) => (
                  <motion.div
                    key={tech.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex flex-col items-center justify-center p-4 bg-secondary/30 rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300 group/icon relative"
                  >
                    <img 
                      src={tech.url} 
                      alt={tech.label}
                      className={`w-10 h-10 grayscale group-hover/icon:grayscale-0 transition-all duration-500 scale-110 ${
                        (tech.id === "openai" || tech.id === "framer") ? "invert brightness-0 invert group-hover/icon:invert-0 group-hover/icon:brightness-100" : ""
                      }`}
                    />
                    
                    {/* Tooltip */}
                    <div className="absolute -bottom-2 opacity-0 group-hover/icon:opacity-100 group-hover/icon:-bottom-4 transition-all duration-300 pointer-events-none z-10">
                      <div className="bg-primary text-[10px] font-black uppercase tracking-widest text-primary-foreground px-2 py-1 rounded shadow-xl whitespace-nowrap">
                        {tech.label}
                      </div>
                    </div>
                  </motion.div>
                ))}


              </div>

            </div>

            {/* Right: Categorized Skills */}
            <div className="space-y-10">
              {Object.entries(skills).map(([category, items], i) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-8 border-l border-primary/20 hover:border-primary transition-colors duration-500"
                >
                  <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-4">
                    {category}
                  </h4>
                  <p className="text-xl md:text-2xl font-bold font-outfit text-foreground/90 leading-snug">
                    {items.join(", ")}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

