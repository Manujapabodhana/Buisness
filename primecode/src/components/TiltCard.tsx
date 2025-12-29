"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
    rotationIntensity?: number; // How much it tilts (default 15)
    isMobileDisabled?: boolean; // Disable on mobile? Default true
}

export function TiltCard({
    children,
    className,
    rotationIntensity = 15,
    isMobileDisabled = true,
}: TiltCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    // Motion values for mouse position
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth out the rotation
    const xSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const ySpring = useSpring(y, { stiffness: 300, damping: 30 });

    // Transform position to rotation degrees
    const rotateX = useMotionTemplate`calc(${ySpring} * ${rotationIntensity}deg)`;
    const rotateY = useMotionTemplate`calc(${xSpring} * -${rotationIntensity}deg)`;

    const [isEnabled, setIsEnabled] = useState(false);

    useEffect(() => {
        // Check for reduced motion preference
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        // Check for mobile (touch) if requested
        const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

        if (reducedMotion || (isMobileDisabled && isTouch)) {
            setIsEnabled(false);
        } else {
            setIsEnabled(true);
        }
    }, [isMobileDisabled]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current || !isEnabled) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        // Calculate mouse position relative to center of card (-0.5 to 0.5)
        const mouseX = (e.clientX - rect.left) / width - 0.5;
        const mouseY = (e.clientY - rect.top) / height - 0.5;

        x.set(mouseX);
        y.set(mouseY);
    };

    const handleMouseLeave = () => {
        if (!isEnabled) return;
        x.set(0);
        y.set(0);
    };

    if (!isEnabled) {
        return <div className={cn(className)}>{children}</div>;
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: "preserve-3d",
                rotateX,
                rotateY,
            }}
            className={cn("relative transition-all duration-200 ease-out", className)}
        >
            <div
                style={{ transform: "translateZ(50px)" }}
                className="h-full w-full"
            >
                {children}
            </div>
        </motion.div>
    );
}
