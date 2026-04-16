"use client";

import { motion } from "framer-motion";

const logosData = [
  { id: "stripe", url: "https://api.iconify.design/logos:stripe.svg" },
  { id: "airbnb", url: "https://api.iconify.design/logos:airbnb-icon.svg" },
  { id: "aws", url: "https://skillicons.dev/icons?i=aws" },
  { id: "google", url: "https://api.iconify.design/logos:google-icon.svg" },
  { id: "vercel", url: "https://skillicons.dev/icons?i=vercel" },
  { id: "github", url: "https://skillicons.dev/icons?i=github" },
  { id: "notion", url: "https://skillicons.dev/icons?i=notion" },
  { id: "slack", url: "https://api.iconify.design/logos:slack-icon.svg" },
  { id: "figma", url: "https://skillicons.dev/icons?i=figma" },
  { id: "shopify", url: "https://api.iconify.design/logos:shopify.svg" },
];



const logos = [...logosData, ...logosData, ...logosData];

export default function SocialProof() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden">
          {/* Header */}
          <div className="text-center mb-16">

            <p className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4">• Global Impact</p>
            <h2 className="text-3xl md:text-5xl font-bold font-outfit tracking-tight mb-6">
              Trusted by <span className="text-primary">industry leaders</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I've collaborated with fast-moving startups and established enterprises 
              to engineer scalable AI products and high-performance web systems.
            </p>
          </div>

          {/* Marquee */}
          <div className="relative flex overflow-hidden group">
            {/* Gradients */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

            <motion.div
              animate={{ x: [0, "-50%"] }}
              transition={{
                repeat: Infinity,
                duration: 50,
                ease: "linear",
              }}
              className="flex gap-16 md:gap-24 items-center whitespace-nowrap py-4"
            >
              {logos.map((logo, i) => (
                <img
                  key={`${logo.id}-${i}`}
                  src={logo.url}
                  alt={logo.id}
                  className="h-10 md:h-12 opacity-50 hover:opacity-100 hover:scale-110 transition-all duration-500 grayscale hover:grayscale-0 cursor-default"
                />
              ))}


            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

