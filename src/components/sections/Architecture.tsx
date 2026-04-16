"use client";

import { motion } from "framer-motion";
import { Server, Database, Globe, Shield, Zap, Cpu } from "lucide-react";

const layers = [
  {
    title: "Client Architecture",
    icon: Globe,
    description: "Highly interactive Next.js 15 apps with Framer Motion and server-side optimization for <1s load times.",
    tech: ["Next.js", "React 19", "Clerk", "Tailwind 4"],
  },
  {
    title: "Core Logic Layer",
    icon: Server,
    description: "Robust Serverless/Edge functions with security-first middleware, Resend for comms, and Stripe for payments.",
    tech: ["TypeScript", "Node.js", "Stripe", "Resend"],
  },
  {
    title: "Data Strategy",
    icon: Database,
    description: "Multi-tenant database design with PostgreSQL, caching with Redis, and vector search for AI-driven features.",
    tech: ["Supabase", "Prisma", "Redis", "Pinecone"],
  },
  {
    title: "Systems Devops",
    icon: Zap,
    description: "Global distribution via Vercel Edge, Docker-based CI/CD, and Sentry for real-time error tracking.",
    tech: ["Vercel", "Docker", "Sentry", "Playwright"],
  },
];


export default function Architecture() {
  return (
    <section className="py-24 bg-secondary/5 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-6 tracking-tight">
            The <span className="text-primary italic">SaaS</span> Foundation
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I don't just write code; I engineer scalable architectures. 
            Here is my battle-tested approach to building stable, high-performance SaaS products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 bg-background border border-border/50 rounded-3xl group hover:border-primary/50 transition-all duration-500"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                <layer.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-outfit mb-4">{layer.title}</h3>
              <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
                {layer.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {layer.tech.map((t) => (
                  <span 
                    key={t}
                    className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-2 py-1 rounded-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Connector lines (Desktop) */}
              {i < layers.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-border group-hover:bg-primary/50 transition-colors -z-10" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Feature Highlights */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 pt-20">

          {[
            { icon: Shield, title: "Security First", desc: "Encryption at rest, JWT/OAuth auth flows, and rate limiting." },
            { icon: Cpu, title: "Peak Performance", desc: "Edge computing, image optimization, and intelligent caching." },
            { icon: Zap, title: "Rapid Iteration", desc: "CI/CD enabled workflows for zero-downtime daily deployments." },
          ].map((feature) => (
            <div key={feature.title} className="flex gap-4">
              <div className="text-primary shrink-0">
                <feature.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
