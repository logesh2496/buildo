"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import clsx from "clsx";

interface ActiveBackgroundProps {
    state: "initial" | "listening" | "speaking" | "processing";
}

export function ActiveBackground({ state }: ActiveBackgroundProps) {
    const [particles, setParticles] = useState<Array<{
        id: number;
        x: number;
        y: number;
        size: number;
        duration: number;
        xOffset: number;
    }>>([]);

    useEffect(() => {
        setParticles(Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 4 + 1,
            duration: Math.random() * 20 + 10,
            xOffset: Math.random() * 20 - 10,
        })));
    }, []);

    const getColors = () => {
        switch (state) {
            case "listening":
                return "from-cyan-900/40 via-blue-900/20 to-black";
            case "speaking":
                return "from-purple-900/40 via-pink-900/20 to-black";
            case "processing":
                return "from-indigo-900/40 via-slate-900/20 to-black";
            case "initial":
            default:
                return "from-slate-900/40 via-black to-black";
        }
    };

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-black transition-colors duration-1000">
            {/* Base Gradient that shifts colors */}
            <motion.div
                className={clsx(
                    "absolute inset-0 bg-gradient-to-br transition-all duration-1000",
                    getColors()
                )}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            />

            {/* Particles */}
            <div className="absolute inset-0">
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        className={clsx(
                            "absolute rounded-full",
                            state === "listening" ? "bg-cyan-400/30" :
                                state === "speaking" ? "bg-purple-400/30" :
                                    "bg-white/10"
                        )}
                        style={{
                            left: `${particle.x}%`,
                            top: `${particle.y}%`,
                            width: particle.size,
                            height: particle.size,
                        }}
                        animate={{
                            y: [0, -100, 0],
                            x: [0, particle.xOffset, 0],
                            opacity: [0.2, 0.8, 0.2],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: particle.duration,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />
                ))}
            </div>

            {/* Grid Overlay for "Tech" feel */}
            <div
                className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] pointer-events-none"
            />

            {/* Vignette */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/80 pointer-events-none" />
        </div>
    );
}
