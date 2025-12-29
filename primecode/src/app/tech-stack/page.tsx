"use client";

import { NeonCard } from "@/components/NeonCard";
import { TECH_STACK } from "@/lib/data";
import { Check } from "lucide-react";

export default function TechStackPage() {
    return (
        <div className="container mx-auto px-4 py-12 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-6">
                <h1 className="text-4xl md:text-6xl font-black tracking-tight">Our <span className="text-neon-cyan">Arsenal</span></h1>
                <p className="text-xl text-muted-foreground">
                    We carefully select the most robust, scalable, and future-proof technologies to power your digital products.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Object.entries(TECH_STACK).map(([category, techs]) => (
                    <NeonCard key={category} intensity="low" neonColor="blue" className="p-8">
                        <h2 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">{category}</h2>
                        <div className="grid grid-cols-2 gap-4">
                            {techs.map((tech) => (
                                <div key={tech.name} className="flex items-center gap-3 p-3 rounded bg-white/5 hover:bg-white/10 transition-colors">
                                    {/* @ts-ignore */}
                                    <tech.icon className="w-5 h-5 text-neon-blue" />
                                    <span className="font-medium">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </NeonCard>
                ))}
            </div>

            <section className="bg-white/5 rounded-2xl p-8 md:p-12 mt-12">
                <h2 className="text-3xl font-bold mb-8 text-center">Why this stack?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-4">
                        <div className="w-10 h-10 rounded-full bg-neon-blue/20 flex items-center justify-center">
                            <Check className="w-6 h-6 text-neon-blue" />
                        </div>
                        <h3 className="text-xl font-bold">Performance First</h3>
                        <p className="text-muted-foreground">Tools like Next.js and Rust-based compilers ensure your app loads instantly and scores 100 on Core Web Vitals.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center">
                            <Check className="w-6 h-6 text-neon-purple" />
                        </div>
                        <h3 className="text-xl font-bold">Type Safety</h3>
                        <p className="text-muted-foreground">End-to-end TypeScript ensures reliable code that is easy to maintain and scale without regression bugs.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-10 h-10 rounded-full bg-neon-pink/20 flex items-center justify-center">
                            <Check className="w-6 h-6 text-neon-pink" />
                        </div>
                        <h3 className="text-xl font-bold">Universal Rendering</h3>
                        <p className="text-muted-foreground">Server Components and Edge functions allow us to deliver dynamic content globally with zero latency.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
