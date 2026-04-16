"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-6 tracking-tight">
              Selected <span className="text-primary italic">Works</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A curated collection of high-impact projects focusing on technical excellence, 
              performance optimization, and solving real-world business challenges.
            </p>
          </div>
          <Link 
            href="https://github.com/yasirnoor234/" 
            target="_blank"
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors group"

          >
            <Terminal className="w-5 h-5" />
            View GitHub Archive
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative grid grid-cols-1 lg:grid-cols-2 gap-8 bg-secondary/10 rounded-[40px] border border-border/50 overflow-hidden hover:border-primary/50 transition-all duration-500 p-6 md:p-10"
            >
              {/* Image Container */}
              <div className="relative h-80 lg:h-full min-h-[320px] rounded-3xl overflow-hidden order-2 lg:order-1">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                
                {/* Visual Metrics Over Image */}
                <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-4">
                  {project.metrics?.map((metric) => (
                    <div key={metric.label} className="bg-background/80 backdrop-blur-md p-4 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
                        {metric.label}
                      </p>
                      <p className="text-xl font-black text-primary">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center order-1 lg:order-2">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold font-outfit mb-3">{project.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/10 text-primary rounded-md">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">The Challenge</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 mb-3">The Engineering Solution</h4>
                    <p className="text-slate-300 leading-relaxed italic border-l-2 border-emerald-400/30 pl-4">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
