import { Hero } from "@/components/Hero";
import { NeonCard } from "@/components/NeonCard";
import { TiltCard } from "@/components/TiltCard";
import { Button } from "@/components/ui/button";
import { SERVICES, PROJECTS, TESTIMONIALS, TECH_STACK } from "@/lib/data";
import { ArrowRight, Quote } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20 overflow-x-hidden">
      <Hero />

      {/* SERVICES SECTION */}
      <section id="services" className="container mx-auto px-4 relative">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple">
              Elite Capabilities
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pushing the boundaries of what is possible on the web with bleeding-edge technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <TiltCard key={index} rotationIntensity={20} className="h-full">
              <NeonCard
                intensity={service.intensity as any}
                neonColor={service.color as any}
                className="h-full flex flex-col items-start gap-4"
              >
                <div className={`p-3 rounded-lg bg-neon-${service.color}/10`}>
                  {/* @ts-ignore */}
                  <service.icon className={`w-8 h-8 text-neon-${service.color}`} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </NeonCard>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Selected Work</h2>
            <p className="text-muted-foreground">Digital experiences that define the future.</p>
          </div>
          <Link href="/projects">
            <Button variant="ghost" className="hidden md:flex group">
              View All Projects <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.slice(0, 3).map((project) => (
            <Link href={`/projects/${project.slug}`} key={project.id} className="block h-full">
              <TiltCard rotationIntensity={10} className="h-full">
                <NeonCard intensity="low" neonColor="blue" className="h-full !p-0 overflow-hidden group">
                  <div className="relative h-48 w-full bg-muted/20 overflow-hidden">
                    {/* Placeholder for Image */}
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-white/5">
                      <span className="font-mono text-xs uppercase tracking-widest">Image Placeholder</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-xs font-mono text-neon-blue px-2 py-1 rounded bg-neon-blue/10 border border-neon-blue/20">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-neon-blue transition-colors">{project.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                  </div>
                </NeonCard>
              </TiltCard>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/projects">
            <Button variant="outline" className="w-full">
              View All Projects
            </Button>
          </Link>
        </div>
      </section>

      {/* TECH STACK CHIPS */}
      <section className="py-20 bg-white/5 border-y border-white/5">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">Powered By Modern Stack</p>
          <div className="flex flex-wrap justify-center gap-4">
            {[...TECH_STACK.Frontend, ...TECH_STACK.Backend, ...TECH_STACK.Cloud].slice(0, 10).map((tech, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-black border border-white/10 hover:border-neon-purple/50 transition-colors cursor-default">
                <tech.icon className="w-4 h-4 text-white" />
                <span className="text-sm font-medium">{tech.name}</span>
              </div>
            ))}
            <Link href="/tech-stack">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-neon-blue/10 border border-neon-blue/30 text-neon-blue hover:bg-neon-blue/20 transition-colors cursor-pointer">
                <span className="text-sm font-medium">+ View Full Stack</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-16">Client Feedback</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <NeonCard key={i} intensity="low" neonColor="cyan" className="relative">
              <Quote className="absolute top-4 right-4 w-8 h-8 text-white/5" />
              <p className="text-lg mb-6 leading-relaxed relative z-10">"{t.content}"</p>
              <div>
                <p className="font-bold text-white">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </NeonCard>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container mx-auto px-4 py-20">
        <NeonCard intensity="high" neonColor="purple" className="relative overflow-hidden text-center py-20">
          <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 blur-3xl opacity-50" />
          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">Ready to verify the future?</h2>
            <p className="text-xl text-muted-foreground">
              Let's build something extraordinary together.
            </p>
            <Link href="/contact" className="inline-block mt-4">
              <Button size="lg" variant="neon" className="text-lg px-8 h-14">
                Start Your Project
              </Button>
            </Link>
          </div>
        </NeonCard>
      </section>
    </div>
  );
}
