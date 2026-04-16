"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Founder @ AIFlow",
    content: "Yasir's ability to blend deep AI logic with premium web engineering is rare. He didn't just build our SaaS; he architected a scalable engine that our users truly love.",
  },
  {
    name: "Sarah Chen",
    role: "CTO @ Innovate Labs",
    content: "The smoothest development experience we've had. His attention to detail—from technical roadmap to the final UI polish—ensured a frictionless launch and a top-tier product.",
  },
  {
    name: "James Wilson",
    role: "Product Lead @ Nexa",
    content: "High-performance code delivered with agency-level aesthetics. If you're building a high-intent AI product, Yasir is the engineer who can actually deliver at scale.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4">• Social Proof</p>
            <h2 className="text-4xl md:text-5xl font-bold font-outfit tracking-tight mb-6">Client <span className="text-primary">Success</span></h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I partner with forward-thinking founders and teams to build products 
              that define their categories.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-secondary/10 border border-border/50 rounded-[40px] hover:border-primary/50 transition-all duration-500 relative flex flex-col justify-between"
              >
                <div className="absolute top-8 right-8 text-primary/10 group-hover:text-primary/20 transition-colors">
                  <Quote className="w-12 h-12" />
                </div>
                
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/80 leading-relaxed italic mb-8 relative z-10">
                    "{t.content}"
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary font-outfit">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm tracking-tight">{t.name}</h4>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black">
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
