"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative p-12 md:p-24 bg-secondary/10 border border-border/50 rounded-[60px] overflow-hidden">
          {/* Decorative Accents */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -z-10" />

          {/* Content */}
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-primary font-bold text-sm uppercase tracking-[0.4em] mb-8">• Ready to Scale</p>
              <h2 className="text-4xl md:text-7xl font-bold font-outfit mb-8 tracking-tight leading-[1.1]">
                Let’s Build Your <br />
                <span className="text-primary">SaaS</span> or <span className="text-primary">Web App</span>
              </h2>
              <p className="text-base md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
                I help founders and enterprises transform complex requirements into 
                high-performance, production-ready digital products that drive growth.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
                <Link
                  href="#calendly"
                  className="w-full sm:w-auto px-6 py-4 md:px-10 md:py-5 bg-primary text-primary-foreground rounded-2xl font-bold text-base md:text-lg flex items-center justify-center gap-3 group hover:shadow-[0_0_40px_rgba(99,102,241,0.5)] transition-all active:scale-95 translate-y-0 hover:-translate-y-1 whitespace-nowrap"
                >
                  <Calendar className="w-5 h-5" />
                  Book a Strategy Call
                </Link>
                <Link
                  href="#contact"
                  className="w-full sm:w-auto px-6 py-4 md:px-10 md:py-5 bg-secondary text-secondary-foreground border border-border/50 rounded-2xl font-bold text-base md:text-lg flex items-center justify-center gap-3 hover:bg-secondary/80 transition-all active:scale-95 translate-y-0 hover:-translate-y-1"
                >
                  Contact Me
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
