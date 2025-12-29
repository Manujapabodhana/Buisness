"use client";

import { NeonCard } from "@/components/NeonCard";
import { TiltCard } from "@/components/TiltCard";
import { PROJECTS } from "@/lib/data";
import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ProjectsPage() {
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");

    const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];

    const filteredProjects = PROJECTS.filter((p) => {
        const matchesCategory = filter === "All" || p.category === filter;
        const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="container mx-auto px-4 py-12 space-y-12">
            <div className="flex flex-col md:flex-row items-end justify-between gap-6">
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight">Our Work</h1>
                    <p className="text-xl text-muted-foreground">Showcase of our finest engineering feats.</p>
                </div>

                {/* Controls */}
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full sm:w-[250px] bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 focus:outline-none focus:border-neon-blue transition-colors"
                        />
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === cat
                                ? "bg-neon-blue text-black shadow-[0_0_10px_theme('colors.neon.blue')]"
                                : "bg-white/5 text-muted-foreground hover:text-white"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project) => (
                    <Link href={`/projects/${project.slug}`} key={project.id} className="block h-full">
                        <TiltCard rotationIntensity={15} className="h-full">
                            <NeonCard intensity="low" neonColor="purple" className="h-full !p-0 overflow-hidden group flex flex-col">
                                <div className="relative h-64 w-full bg-muted/20 overflow-hidden shrink-0">
                                    {/* Placeholder for Image */}
                                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-white/5">
                                        <span className="font-mono text-xs uppercase tracking-widest">Project Image</span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />

                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs border border-white/10">View Case Study</span>
                                    </div>

                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className="text-2xl font-bold mb-1 group-hover:text-neon-purple transition-colors">{project.title}</h3>
                                        <span className="text-xs font-mono text-neon-purple px-2 py-1 rounded bg-neon-purple/10 border border-neon-purple/20">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6 flex-grow flex flex-col justify-between">
                                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {project.tech.map((t) => (
                                            <span key={t} className="text-[10px] px-2 py-1 rounded bg-white/5 text-muted-foreground border border-white/5">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </NeonCard>
                        </TiltCard>
                    </Link>
                ))}
                {filteredProjects.length === 0 && (
                    <div className="col-span-full py-20 text-center text-muted-foreground">
                        <p>No projects found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
