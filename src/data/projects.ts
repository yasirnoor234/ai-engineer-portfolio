export interface Project {
  id: string;
  title: string;
  description: string;
  challenge: string;
  solution: string;
  image: string;
  tags: string[];
  link: string;
  metrics?: { label: string; value: string }[];
}


export const projects: Project[] = [
  {
    id: "premium-saas",
    title: "EcoSphere AI",
    description: "Enterprise SaaS platform for sustainability tracking and reporting.",
    challenge: "Processing high-velocity streaming data from 10k+ sensors with sub-second latency while maintaining 100% data integrity for compliance audit trails.",
    solution: "Designed a multi-stage ingestion pipeline using Go and Redis Streams, coupled with a Next.js real-time dashboard utilizing WebSockets and D3.js for live telemetry.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tags: ["Next.js", "TypeScript", "D3.js", "PostgreSQL"],
    link: "https://example.com",
    metrics: [
      { label: "Performance", value: "99/100" },
      { label: "User Growth", value: "+140%" },
    ],
  },
  {
    id: "fintech-app",
    title: "NexPay Fintech",
    description: "High-security payment gateway with sub-50ms transaction latency.",
    challenge: "Ensuring ACID compliance across distributed nodes without bottlenecking transaction throughput during peak commerce events like Black Friday.",
    solution: "Implemented a distributed locking mechanism and an optimistic concurrency control strategy in Go, using Redis for high-speed state management.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    tags: ["Go", "Redis", "AWS", "gRPC"],
    link: "https://example.com",
    metrics: [
      { label: "Latency", value: "<50ms" },
      { label: "Uptime", value: "99.99%" },
    ],
  },
  {
    id: "e-commerce-engine",
    title: "LuxeCommerce",
    description: "Headless e-commerce engine for luxury fashion brands.",
    challenge: "Migrating from a monolithic legacy system to a headless architecture while handling complex inventory synchronization across multiple 3rd party providers.",
    solution: "Architected a custom GraphQL middleware to unify disparate data sources and built a high-conversion frontend using React and server-side cache invalidation.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
    tags: ["React", "Shopify", "Node.js", "GraphQL"],
    link: "https://example.com",
    metrics: [
      { label: "Sales Boost", value: "25%" },
      { label: "Load Time", value: "-40%" },
    ],
  },
];

