import { NeonCard } from "@/components/NeonCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Trophy, Target, Lightbulb, Users } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-12 space-y-24">
            {/* Intro */}
            <section className="text-center space-y-6 max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-black tracking-tight">We Architect the <span className="text-neon-cyan">Future</span></h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    PrimeCode is a next-generation software engineering agency.
                    We combine silicon valley engineering standards with avant-garde aesthetics
                    to build digital products that stand the test of time.
                </p>
            </section>

            {/* Values Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: "Innovation", icon: Lightbulb, desc: "We don't follow trends; we set them." },
                    { title: "Precision", icon: Target, desc: "Pixel-perfect code and design." },
                    { title: "Excellence", icon: Trophy, desc: "Good enough is not in our vocabulary." },
                    { title: "Partnership", icon: Users, desc: "We build with you, not just for you." },
                ].map((item, i) => (
                    <NeonCard key={i} intensity="low" className="p-6 text-center space-y-4">
                        <div className="mx-auto w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                            <item.icon className="w-6 h-6 text-neon-blue" />
                        </div>
                        <h3 className="text-xl font-bold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </NeonCard>
                ))}
            </section>

            {/* Timeline */}
            <section className="relative">
                <h2 className="text-3xl font-bold mb-12 text-center">Our Process</h2>
                <div className="absolute left-1/2 -translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-neon-blue via-neon-purple to-transparent opacity-30 hidden md:block" />

                <div className="space-y-12 relative">
                    {[
                        { step: "01", title: "Discovery", desc: "Understanding your vision, goals, and market." },
                        { step: "02", title: "Design", desc: "Crafting the user experience and futuristic UI." },
                        { step: "03", title: "Development", desc: "Writing clean, scalable, and high-performance code." },
                        { step: "04", title: "Launch", desc: "Deployment, testing, and go-live strategy." },
                    ].map((item, i) => (
                        <div key={i} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? "md:text-right" : "md:flex-row-reverse md:text-left"}`}>
                            <div className="flex-1 space-y-2">
                                <span className="text-6xl font-black text-white/5">{item.step}</span>
                                <h3 className="text-2xl font-bold text-neon-blue">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                            <div className="relative z-10 w-4 h-4 rounded-full bg-neon-blue shadow-[0_0_20px_theme('colors.neon.blue')] hidden md:block" />
                            <div className="flex-1" />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
