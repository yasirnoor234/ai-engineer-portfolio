"use client";

import { motion } from "framer-motion";
import { Search, Map, Terminal, Rocket, CheckCircle2 } from "lucide-react";

const steps = [
  {
    label: "01",
    title: "Discovery",
    subtitle: "Strategy & Insight",
    description: "I start by understanding your vision, market position, and core KPIs to architect a solution that truly moves the needle for your business.",
    icon: Search,
    color: "from-blue-500/20 to-transparent",
  },
  {
    label: "02",
    title: "Planning",
    subtitle: "Roadmap & Architecture",
    description: "I define the technical architecture, select the optimal AI models, and create a comprehensive roadmap to ensure zero friction during execution.",
    icon: Map,
    color: "from-purple-500/20 to-transparent",
  },
  {
    label: "03",
    title: "Development",
    subtitle: "Premium Engineering",
    description: "Using an iterative, test-driven approach, I build your product with a focus on high-performance code, scalable logic, and breathtaking UX.",
    icon: Terminal,
    color: "from-emerald-500/20 to-transparent",
  },
  {
    label: "04",
    title: "Deployment",
    subtitle: "Scale & Launch",
    description: "Your project is launched with a global CI/CD pipeline, including comprehensive monitoring and a clear roadmap for rapid post-launch scaling.",
    icon: Rocket,
    color: "from-orange-500/20 to-transparent",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4">• Execution</p>
            <h2 className="text-4xl md:text-5xl font-bold font-outfit tracking-tight mb-6">How I <span className="text-primary">Work</span></h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I follow a systematic, high-performance workflow designed to turn complex 
              AI concepts into scalable, production-ready SaaS products.
            </p>
          </div>


          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative">

            {/* Timeline Line (Desktop) */}
            <div className="hidden lg:block absolute top-[60px] left-[50px] right-[50px] h-px bg-gradient-to-r from-transparent via-border to-transparent -z-10" />

            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                className="group relative p-8 lg:p-10 hover:bg-secondary/20 transition-all duration-500 rounded-[40px] border border-transparent hover:border-border/50"
              >
                {/* Step Marker */}
                <div className="relative mb-10">
                  <div className="w-14 h-14 bg-background border border-border/50 rounded-2xl flex items-center justify-center group-hover:border-primary/50 group-hover:text-primary transition-all duration-500 relative z-10 shadow-lg">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div className="absolute top-1/2 -left-2 w-16 h-16 bg-primary/10 blur-2xl -translate-y-1/2 -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute -top-4 -right-4 text-4xl font-black font-outfit text-border group-hover:text-primary/10 transition-colors pointer-events-none">
                    {step.label}
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold font-outfit group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs font-black uppercase tracking-widest text-primary/60">
                      {step.subtitle}
                    </p>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Progress Indicators */}
                <div className="mt-8 flex items-center gap-2">
                  <div className="w-8 h-1 bg-border rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ x: "-100%" }}
                      whileInView={{ x: 0 }}
                      transition={{ delay: i * 0.4, duration: 1 }}
                      className="w-full h-full bg-primary"
                    />
                  </div>
                  <CheckCircle2 className="w-3 h-3 text-border group-hover:text-primary transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
