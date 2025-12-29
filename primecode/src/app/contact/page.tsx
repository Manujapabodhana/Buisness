"use client";

import { NeonCard } from "@/components/NeonCard";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("sending");
        // Simulate API call
        setTimeout(() => setStatus("success"), 1500);
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Info Side */}
                <div className="space-y-8">
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight">Let's Build the <br /> <span className="text-neon-purple">Impossible</span></h1>
                    <p className="text-xl text-muted-foreground">
                        Ready to transform your digital presence? Reach out to our team of experts.
                    </p>

                    <div className="space-y-6">
                        <NeonCard intensity="low" className="flex items-center gap-4 p-6">
                            <div className="p-3 bg-neon-blue/10 rounded-lg">
                                <Mail className="w-6 h-6 text-neon-blue" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Email Us</p>
                                <p className="text-lg font-bold">hello@primecode.com</p>
                            </div>
                        </NeonCard>

                        <NeonCard intensity="low" className="flex items-center gap-4 p-6">
                            <div className="p-3 bg-neon-purple/10 rounded-lg">
                                <Phone className="w-6 h-6 text-neon-purple" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Call Us</p>
                                <p className="text-lg font-bold">+1 (555) 000-0000</p>
                            </div>
                        </NeonCard>

                        <NeonCard intensity="low" className="flex items-center gap-4 p-6">
                            <div className="p-3 bg-neon-pink/10 rounded-lg">
                                <MapPin className="w-6 h-6 text-neon-pink" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Visit HQ</p>
                                <p className="text-lg font-bold">San Francisco, CA</p>
                            </div>
                        </NeonCard>
                    </div>
                </div>

                {/* Form Side */}
                <div>
                    <NeonCard intensity="medium" borderOnly className="p-8">
                        {status === "success" ? (
                            <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-4">
                                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
                                    <span className="text-4xl">✅</span>
                                </div>
                                <h3 className="text-2xl font-bold">Message Sent!</h3>
                                <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
                                <Button variant="outline" onClick={() => setStatus("idle")}>Send Another</Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Name</label>
                                    <input required className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Email</label>
                                    <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all" placeholder="john@company.com" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Project Type</label>
                                    <select className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all">
                                        <option>Web Application</option>
                                        <option>Mobile App</option>
                                        <option>UI/UX Design</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Message</label>
                                    <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all" placeholder="Tell us about your next big idea..." />
                                </div>
                                <Button type="submit" variant="neon" className="w-full h-12 text-lg" disabled={status === "sending"}>
                                    {status === "sending" ? "Sending..." : "Send Message"}
                                </Button>
                            </form>
                        )}
                    </NeonCard>
                </div>
            </div>
        </div>
    );
}
