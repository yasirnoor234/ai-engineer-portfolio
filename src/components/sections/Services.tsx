"use client";

import { motion } from "framer-motion";
import { Code2, Rocket, Cpu, Globe, Zap, CheckCircle2, Search } from "lucide-react";

import Link from "next/link";


const services = [
  {
    title: "SaaS MVP Development",
    icon: Rocket,
    description: "Launch your product in 6-8 weeks with a scalable foundation, full authentication, and stripe integration.",
    features: ["Modular Architecture", "Cloud-Native Setup", "Payment Systems", "SEO Optimization"],
  },
  {
    title: "Architectural Audit",
    icon: Search,
    description: "Deep-dive into your existing codebase to identify bottlenecks, security risks, and scaling opportunities.",
    features: ["Performance Tuning", "Security Hardening", "Refactoring Roadmap", "DB Optimization"],
  },
  {
    title: "Full-Stack Consulting",
    icon: Code2,
    description: "Expert guidance on selecting the right tech stack, team workflows, and long-term technical strategy.",
    features: ["Tech Stack Selection", "CI/CD Implementation", "Team Mentorship", "Code Quality Standards"],
  },
  {
    title: "AI SaaS Development",
    icon: Cpu,
    description: "Launch intelligent SaaS products with LLM integration, custom RAG pipelines, and vector database architecture.",
    features: ["LLM Integration", "Vector Search (Pinecone)", "AI Agent Workflows", "Prompt Engineering"],
  },
  {
    title: "Next.js Web Applications",
    icon: Globe,
    description: "High-performance, SEO-optimized web apps built with Next.js 15, TypeScript, and modern Server Components.",
    features: ["Server Components", "Streaming & Suspense", "Edge Distribution", "Advanced SEO"],
  },
  {
    title: "API & Automation Systems",
    icon: Zap,
    description: "Robust backend systems and automated workflows that connect your business processes with high reliability.",
    features: ["REST/GraphQL APIs", "Workflow Automation", "Third-party Integrations", "Database Design"],
  },
];



export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-20 gap-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-6 tracking-tight">
              Strategic <span className="text-primary">Partnerships</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I don't just write code; I partner with SaaS founders to build high-performance 
              products that solve real business problems and scale with confidence.
            </p>
          </div>
          <Link
            href="#contact"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-bold hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all active:scale-95"
          >
            Start a Project
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-secondary/10 border border-border/50 rounded-[40px] hover:border-primary/50 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-outfit mb-4">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-10 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
