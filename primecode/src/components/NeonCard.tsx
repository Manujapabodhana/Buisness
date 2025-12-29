"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface NeonCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    intensity?: "low" | "medium" | "high";
    neonColor?: "blue" | "purple" | "cyan" | "pink";
    borderOnly?: boolean;
}

export function NeonCard({
    children,
    className,
    intensity = "medium",
    neonColor = "blue",
    borderOnly = false,
    ...props
}: NeonCardProps) {
    // Map intensity to shadow/glow values
    const glowMap = {
        low: "hover:shadow-[0_0_10px_var(--neon-color)]",
        medium: "hover:shadow-[0_0_20px_var(--neon-color)]",
        high: "hover:shadow-[0_0_30px_var(--neon-color),0_0_60px_var(--neon-color)]",
    };

    const borderGlowMap = {
        low: "border-opacity-50",
        medium: "border-opacity-80",
        high: "border-opacity-100 drop-shadow-[0_0_5px_var(--neon-color)]",
    };

    // Resolve color variable
    const colorVar = {
        blue: "theme('colors.neon.blue')",
        purple: "theme('colors.neon.purple')",
        cyan: "theme('colors.neon.cyan')",
        pink: "theme('colors.neon.pink')",
    }[neonColor];

    return (
        <div
            className={cn(
                "relative group rounded-xl border border-transparent transition-all duration-300",
                "bg-background/80 backdrop-blur-md overflow-hidden", // Glassmorphism base
                className
            )}
            style={
                {
                    "--neon-color": colorVar,
                } as React.CSSProperties
            }
            {...props}
        >
            {/* Animated Border Gradient Layer */}
            <div
                className={cn(
                    "absolute inset-[-2px] -z-10 rounded-xl bg-gradient-to-r from-transparent via-[var(--neon-color)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-border-spin",
                    intensity === "high" ? "blur-sm" : ""
                )}
            />

            {/* Static Border (fallback/base) */}
            <div className={cn(
                "absolute inset-0 rounded-xl border border-[var(--neon-color)]/30 transition-all duration-300",
                borderOnly ? "" : glowMap[intensity],
                "group-hover:border-[var(--neon-color)]"
            )} />

            {/* Content */}
            <div className="relative z-10 p-6 h-full">
                {children}
            </div>
        </div>
    );
}
