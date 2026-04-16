"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, MessageCircle, Calendar } from "lucide-react";
import Link from "next/link";

const socialLinks = [
  { type: "skill", icon: "github", href: "https://github.com/yasirnoor234/", label: "GitHub" },
  { type: "skill", icon: "linkedin", href: "https://www.linkedin.com/in/yasir-noor/", label: "LinkedIn" },
  { type: "lucide", icon: MessageCircle, href: "https://wa.me/923124751093", label: "WhatsApp" },
  { type: "lucide", icon: Mail, href: "mailto:yasirnoordev@gmail.com", label: "Email" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: Contact Info */}
            <div className="space-y-12">
              <div className="max-w-xl">
                <p className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4">• Get In Touch</p>
                <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-6 tracking-tight leading-tight">
                  Let's connect and <br /><span className="text-primary italic">explore</span> your vision.
                </h2>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group">

                  <div className="w-14 h-14 bg-secondary/50 border border-border/50 rounded-2xl flex items-center justify-center group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Email Me</p>
                    <p className="text-xl font-bold font-outfit">yasirnoordev@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-secondary/50 border border-border/50 rounded-2xl flex items-center justify-center group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Call / WhatsApp</p>
                    <p className="text-xl font-bold font-outfit">+92 312 4751093</p>
                  </div>
                </div>
              </div>

              {/* Social Grid */}
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-secondary/30 border border-border/50 hover:border-primary/50 hover:bg-secondary/50 transition-all group"
                  >
                    {social.type === "skill" ? (
                      <img
                        src={`https://skillicons.dev/icons?i=${social.icon}`}
                        alt={social.label}
                        className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                    ) : (
                      <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    )}
                    <span className="text-xs font-bold uppercase tracking-widest">{social.label}</span>
                  </Link>
                ))}
              </div>
            </div>            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-secondary/10 border border-border/50 p-8 md:p-10 rounded-[40px] relative overflow-hidden"
            >
              <form
                action="https://api.web3forms.com/submit"
                method="POST"
                className="space-y-6"
              >
                {/* Web3Forms Access Key from .env.local */}
                <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_KEY || ""} />
                <input type="hidden" name="from_name" value="YasirNoor Portfolio" />
                <input type="hidden" name="subject" value="New Portfolio Inquiry" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Name</label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full bg-background border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors placeholder:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full bg-background border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors placeholder:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Phone Number</label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="+92 312 4751093"
                      className="w-full bg-background border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors placeholder:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Service Interest</label>
                    <select
                      name="service"
                      required
                      defaultValue=""
                      className="w-full bg-background border border-border/50 rounded-2xl px-6 py-[18px] focus:outline-none focus:border-primary/50 transition-colors appearance-none cursor-pointer text-muted-foreground"
                    >
                      <option value="" disabled>Select a Service</option>
                      <option value="AI SaaS Development">AI SaaS Development</option>
                      <option value="Next.js Web Apps">Next.js Web Apps</option>
                      <option value="API & Automation">API & Automation</option>
                      <option value="Full-Stack Engineering">Full-Stack Engineering</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell me about your project vision..."
                    className="w-full bg-background border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors resize-none placeholder:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-5 bg-primary text-primary-foreground rounded-2xl font-bold text-lg flex items-center justify-center gap-3 group hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all active:scale-95"
                >
                  Send Inquiry
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}





