"use client";

import { motion } from "framer-motion";
import { CheckCircle2, FlaskConical, History, Star } from "lucide-react";

const stats = [
  {
    label: "Projects Completed",
    value: "50+",
    icon: CheckCircle2,
    color: "text-emerald-400",
  },
  {
    label: "SaaS Products Built",
    value: "12",
    icon: FlaskConical,
    color: "text-primary",
  },
  {
    label: "Years Experience",
    value: "8+",
    icon: History,
    color: "text-amber-400",
  },
  {
    label: "Satisfaction Rate",
    value: "100%",
    icon: Star,
    color: "text-indigo-400",
  },
];

export default function Stats() {
  return (
    <section className="py-12 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 bg-secondary/10 border border-white/5 rounded-3xl group transition-all duration-300 hover:border-white/10 hover:bg-secondary/20"
            >
              <div className={`w-10 h-10 rounded-xl bg-background/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl md:text-4xl font-black font-outfit tracking-tighter mb-1">
                  {stat.value}
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
