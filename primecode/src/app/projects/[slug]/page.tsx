import { NeonCard } from "@/components/NeonCard";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/lib/data";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProjectDetail({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = PROJECTS.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-12 space-y-12">
            <Link href="/projects" className="inline-flex items-center text-sm text-muted-foreground hover:text-white transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Work
            </Link>

            {/* Header */}
            <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                    <span className="text-sm font-mono text-neon-blue px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/20">
                        {project.category}
                    </span>
                    <span className="text-sm text-muted-foreground">Dec 2024</span>
                </div>
                <h1 className="text-4xl md:text-7xl font-black tracking-tighter">{project.title}</h1>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed">
                    {project.description}
                </p>
            </div>

            {/* Hero Image Shim */}
            <div className="w-full aspect-video rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
                <span className="text-muted-foreground/30 text-4xl font-bold uppercase tracking-widest">Project Visuals</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Sidebar info */}
                <div className="space-y-8">
                    <NeonCard intensity="low" className="p-6 space-y-6">
                        <div>
                            <h4 className="font-bold mb-2 text-white">Client</h4>
                            <p className="text-muted-foreground">Confidential Global Brand</p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-2 text-white">Services</h4>
                            <p className="text-muted-foreground">UI/UX, Frontend Dev, Backend API</p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-2 text-white">Tech Stack</h4>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map(t => (
                                    <span key={t} className="text-xs px-2 py-1 bg-white/10 rounded">{t}</span>
                                ))}
                            </div>
                        </div>
                        <Button className="w-full gap-2">
                            Visit Live Site <ExternalLink className="w-4 h-4" />
                        </Button>
                    </NeonCard>
                </div>

                {/* Content */}
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
                        <p className="text-muted-foreground leading-loose text-lg">
                            The client needed a solution that could handle millions of concurrent connections without compromising on the visual fidelity of the user interface.
                            Legacy systems were slowing down operational efficiency, and the lack of real-time data visualization was hindering decision-making processes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6">The Solution</h2>
                        <p className="text-muted-foreground leading-loose text-lg mb-6">
                            We engineered a bespoke architecture utilizing Next.js for server-side rendering and edge caching.
                            We integrated WebSocket connections for real-time updates and used WebGL for high-performance data rendering.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="h-64 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                                <span className="text-muted-foreground/50 text-sm">UI Component Library</span>
                            </div>
                            <div className="h-64 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                                <span className="text-muted-foreground/50 text-sm">Admin Dashboard View</span>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6">Results</h2>
                        <div className="grid grid-cols-3 gap-6">
                            <div className="p-6 rounded-xl bg-neon-blue/5 border border-neon-blue/20 text-center">
                                <span className="text-3xl md:text-4xl font-black text-neon-blue block mb-2">300%</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-wider">Speed Increase</span>
                            </div>
                            <div className="p-6 rounded-xl bg-neon-purple/5 border border-neon-purple/20 text-center">
                                <span className="text-3xl md:text-4xl font-black text-neon-purple block mb-2">2.5M</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-wider">Daily Users</span>
                            </div>
                            <div className="p-6 rounded-xl bg-neon-pink/5 border border-neon-pink/20 text-center">
                                <span className="text-3xl md:text-4xl font-black text-neon-pink block mb-2">0s</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-wider">Downtime</span>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Next Project CTA */}
            <section className="border-t border-white/10 pt-12 flex justify-end">
                <Link href="/projects" className="group flex items-center text-xl font-bold hover:text-neon-blue transition-colors">
                    Next Project <ArrowRight className="ml-2 transition-transform group-hover:translate-x-2" />
                </Link>
            </section>
        </div>
    );
}
