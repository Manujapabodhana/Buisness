import { Code2, Smartphone, Cpu, Cloud, Database, Terminal, Globe, Shield, Rocket } from "lucide-react";

export const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/projects" },
    { label: "Tech Stack", href: "/tech-stack" },
    { label: "About", href: "/about" },
];

export const SERVICES = [
    {
        title: "Modern Web Apps",
        description: "Built with Next.js 15 and React Server Components. Blazing fast performance meets stunning aesthetics.",
        icon: Code2,
        color: "blue",
        intensity: "medium",
    },
    {
        title: "Mobile-First UI",
        description: "Responsive layouts that adapt perfectly to any device. Touch-optimized interactions and animations.",
        icon: Smartphone,
        color: "purple",
        intensity: "high",
    },
    {
        title: "System Architecture",
        description: "Scalable backend solutions using serverless edge computing and modern database infrastructure.",
        icon: Cpu,
        color: "pink",
        intensity: "medium",
    },
];

export const PROJECTS = [
    {
        id: "fintech-dashboard",
        slug: "fintech-dashboard",
        title: "NeonFin Fintech Dashboard",
        category: "Fintech",
        description: "A real-time financial tracking dashboard with predictive AI analytics and dark mode visualization.",
        tech: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
        image: "/projects/fintech.jpg" // Placeholder
    },
    {
        id: "medical-portal",
        slug: "medical-portal",
        title: "MedCore Patient Portal",
        category: "Healthcare",
        description: "Secure, HIPAA-compliant patient management system with telemedicine integration.",
        tech: ["React", "Node.js", "PostgreSQL", "WebRTC"],
        image: "/projects/medical.jpg" // Placeholder
    },
    {
        id: "ecommerce-platform",
        slug: "ecommerce-platform",
        title: "ShopUltra E-Commerce",
        category: "E-Commerce",
        description: "High-performance headless commerce solution with 3D product previews.",
        tech: ["Next.js", "Shopify API", "Three.js", "Stripe"],
        image: "/projects/ecommerce.jpg" // Placeholder
    },
    {
        id: "ai-content-generator",
        slug: "ai-content-generator",
        title: "GenText AI Suite",
        category: "AI Tools",
        description: "SaaS platform for generating marketing copy using LLMs.",
        tech: ["Python", "FastAPI", "React", "OpenAI API"],
        image: "/projects/ai.jpg" // Placeholder
    },
    {
        id: "logistics-tracker",
        slug: "logistics-tracker",
        title: "FleetTrack Logistics",
        category: "Logistics",
        description: "Real-time fleet tracking and route optimization engine.",
        tech: ["Vue.js", "Firebase", "Google Maps API"],
        image: "/projects/logistics.jpg" // Placeholder
    },
    {
        id: "social-network",
        slug: "social-network",
        title: "ConnectHub Social",
        category: "Social",
        description: "Next-gen social networking platform focused on privacy and community.",
        tech: ["Next.js", "Supabase", "Prisma"],
        image: "/projects/social.jpg" // Placeholder
    }
];

export const TECH_STACK = {
    Frontend: [
        { name: "Next.js", icon: Globe },
        { name: "React", icon: Code2 },
        { name: "Tailwind CSS", icon: Code2 },
        { name: "TypeScript", icon: Code2 },
    ],
    Backend: [
        { name: "Node.js", icon: Terminal },
        { name: "Python", icon: Terminal },
        { name: "Go", icon: Terminal },
    ],
    Cloud: [
        { name: "AWS", icon: Cloud },
        { name: "Vercel", icon: Cloud },
        { name: "Supabase", icon: Database },
    ],
    Mobile: [
        { name: "React Native", icon: Smartphone },
        { name: "Flutter", icon: Smartphone },
    ]
};

export const TESTIMONIALS = [
    {
        name: "Sarah Chen",
        role: "CTO, TechFlow",
        content: "PrimeCode delivered a masterpiece. The attention to detail and performance optimization is unlike anything we've seen.",
    },
    {
        name: "Marcus Rodriguez",
        role: "Founder, StartUp X",
        content: "From concept to launch, the process was seamless. Our user engagement tripled after the redesign.",
    },
    {
        name: "Emily Watson",
        role: "Product Lead, Enterprise Corp",
        content: "Professional, futuristic, and reliable. PrimeCode is our go-to partner for all things web.",
    }
];
