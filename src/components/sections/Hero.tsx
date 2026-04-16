"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal as TerminalIcon, Code2, Sparkles, Zap } from "lucide-react";
import Link from "next/link";
import Terminal from "@/components/ui/Terminal";

import { siteConfig } from "@/data/config";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-32 pb-16">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-[128px] animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="text-left max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8"
            >
              <TerminalIcon className="w-4 h-4" />
              <span>Senior Full-Stack AI Engineer</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold font-outfit tracking-tighter mb-8 leading-[0.9]"
            >
              Architecting <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400 italic">AI SaaS</span> for Scale.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-12 max-w-xl leading-relaxed"
            >
              I engineer intelligent, high-performance digital products. 
              My focus is on LLM integration, vector architecture, and premium AI-driven experiences.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Link
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all active:scale-95 flex items-center justify-center gap-2 group"
              >
                Hire an AI Expert
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#projects"
                className="w-full sm:w-auto px-8 py-4 bg-secondary text-secondary-foreground rounded-2xl font-bold text-lg hover:bg-secondary/80 transition-all active:scale-95"
              >
                View AI Systems
              </Link>
            </motion.div>

          </div>

          {/* Terminal Mockup & Tech Stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col gap-6"
          >
            <div className="w-full">
              <Terminal />
            </div>
            
            {/* Constrained Marquee */}
            <div className="w-full relative py-2">
              <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent z-10" />
              
              <div className="overflow-hidden flex gap-4">
                <motion.div 
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 30, 
                    ease: "linear" 
                  }}
                  className="flex gap-4 min-w-full shrink-0"
                >
                  {[
                    "openai", "py", "nextjs", "react", "ts", "tailwind", 
                    "nodejs", "docker", "vercel", "aws", "supabase", "mongodb", "mysql", "prisma"
                  ].concat([
                    "openai", "py", "nextjs", "react", "ts", "tailwind", 
                    "nodejs", "docker", "vercel", "aws", "supabase", "mongodb", "mysql", "prisma"
                  ]).map((icon, idx) => (
                    <div 
                      key={idx}
                      className="w-10 h-10 bg-secondary/20 border border-white/5 rounded-xl flex items-center justify-center grayscale hover:grayscale-0 hover:border-primary/50 transition-all duration-300 shrink-0"
                    >
                      <img 
                        src={`https://skillicons.dev/icons?i=${icon}`} 
                        alt={icon}
                        className="w-5 h-5 object-contain"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>



        </div>
      </div>
    </section>
  );
}

