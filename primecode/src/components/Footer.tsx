import Link from "next/link";
import { Github, Twitter, Linkedin, Zap } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full border-t border-white/10 bg-black pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="relative flex items-center justify-center w-8 h-8 rounded bg-white/5 border border-white/10 group-hover:border-neon-blue transition-colors">
                                <Zap className="w-4 h-4 text-neon-blue" />
                            </div>
                            <span className="text-xl font-bold">PrimeCode</span>
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-[250px]">
                            Building the digital future with precision, speed, and aesthetics.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h4>
                        <ul className="space-y-2">
                            <li><Link href="/about" className="text-muted-foreground hover:text-neon-blue text-sm transition-colors">About Us</Link></li>
                            <li><Link href="/projects" className="text-muted-foreground hover:text-neon-blue text-sm transition-colors">Our Work</Link></li>
                            <li><Link href="/tech-stack" className="text-muted-foreground hover:text-neon-blue text-sm transition-colors">Tech Stack</Link></li>
                            <li><Link href="/contact" className="text-muted-foreground hover:text-neon-blue text-sm transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h4>
                        <ul className="space-y-2">
                            <li className="text-muted-foreground text-sm">Web Development</li>
                            <li className="text-muted-foreground text-sm">Mobile Applications</li>
                            <li className="text-muted-foreground text-sm">UI/UX Design</li>
                            <li className="text-muted-foreground text-sm">Cloud Architecture</li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Connect</h4>
                        <div className="flex items-center gap-4">
                            <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-neon-blue/20 hover:text-neon-blue transition-all">
                                <Twitter className="w-4 h-4" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-neon-blue/20 hover:text-neon-blue transition-all">
                                <Github className="w-4 h-4" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-neon-blue/20 hover:text-neon-blue transition-all">
                                <Linkedin className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-muted-foreground text-xs">
                        &copy; {new Date().getFullYear()} PrimeCode Systems Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-xs text-muted-foreground">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
