import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { siteConfig } from "@/data/config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${siteConfig.name}`,
    default: `${siteConfig.name} - ${siteConfig.title}`,
  },
  description: siteConfig.description,
  keywords: ["Senior Full-Stack Engineer", "Product Designer", "Next.js Expert", "TypeScript", "SaaS Development"],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yasirnoor.com",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    images: ["/og-image.png"],
    creator: "@yasirnoor",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body
        className={`${inter.variable} ${outfit.variable} font-inter min-h-full bg-slate-950 text-foreground selection:bg-primary/20 selection:text-primary overflow-x-hidden`}
      >
        <div className="max-w-7xl mx-auto relative min-h-screen flex flex-col bg-background">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>




    </html>
  );
}

