"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-background flex flex-col items-center justify-center text-center">

            {/* 1. Background Effects */}
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] pointer-events-none" />

            {/* Animated Gradient Blob (Noise/Glow) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-neon-purple/20 blur-[120px] rounded-full animate-pulse pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-neon-blue/10 blur-[100px] rounded-full pointer-events-none" />

            {/* 2. Content */}
            <div className="relative z-10 container px-4 md:px-6 flex flex-col items-center gap-6">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 rounded-full border border-neon-blue/30 bg-neon-blue/10 px-4 py-1.5 text-sm font-medium text-neon-blue backdrop-blur-md"
                >
                    <Zap className="h-4 w-4 fill-neon-blue" />
                    <span className="tracking-wide uppercase text-xs">Future of Software Engineering</span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                >
                    Prime<span className="text-neon-cyan glow-text">Code</span>.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="max-w-[700px] text-lg md:text-xl text-muted-foreground/80 leading-relaxed"
                >
                    We build high-end, future-ready digital experiences.
                    Enterprise performance meets cyberpunk aesthetics.
                </motion.p>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-wrap items-center justify-center gap-4 mt-8"
                >
                    <Button size="lg" variant="neon" className="group text-lg h-12 px-8">
                        Start Project
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>

                    <Button size="lg" variant="ghost" className="text-lg h-12 px-8 hover:bg-white/5 border border-transparent hover:border-white/10">
                        View Work
                    </Button>
                </motion.div>

            </div>

            {/* 3. Micro Interactions */}
            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50"
            >
                <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
                <div className="h-10 w-[1px] bg-gradient-to-b from-transparent via-neon-blue to-transparent animate-pulse" />
            </motion.div>
        </section>
    );
}
