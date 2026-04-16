import Link from "next/link";
import { siteConfig, navLinks } from "@/data/config";
import { Mail, MessageCircle } from "lucide-react";

const socialLinks = [
  { type: "skill", icon: "github", href: "https://github.com/yasirnoor234/", label: "GitHub" },
  { type: "skill", icon: "linkedin", href: "https://www.linkedin.com/in/yasir-noor/", label: "LinkedIn" },
  { type: "lucide", icon: MessageCircle, href: "https://wa.me/923124751093", label: "WhatsApp" },
  { type: "lucide", icon: Mail, href: "mailto:yasirnoordev@gmail.com", label: "Email" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tighter mb-4 block group">
              {siteConfig.name}<span className="text-primary group-hover:pl-0.5 transition-all">.</span>
            </Link>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Engineering intelligent SaaS products and high-performance AI-driven systems for scale.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group text-sm"
                  >
                    <span className="w-1 h-1 rounded-full bg-border group-hover:bg-primary transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Connect</h4>
            <div className="flex gap-4">

              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-secondary/50 border border-border/50 flex items-center justify-center hover:border-primary/50 transition-all group"
                  aria-label={social.label}
                >
                  {social.type === "skill" ? (
                    <img 
                      src={`https://skillicons.dev/icons?i=${social.icon}`} 
                      alt={social.label}
                      className="w-5 h-5 object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  ) : (
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>


        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
