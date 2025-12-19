"use client";

import { motion, Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { MoveRight } from "lucide-react";
import clsx from "clsx";

interface OrbProps {
    state: "initial" | "listening" | "speaking" | "processing";
}

export function Orb({ state }: OrbProps) {
    const [pulse, setPulse] = useState(false);

    useEffect(() => {
        // Arbitrary pulse for "alive" feeling
        const interval = setInterval(() => {
            setPulse((prev) => !prev);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const variants: Variants = {
        initial: {
            scale: 1,
            opacity: 0.8,
            boxShadow: "0 0 20px 5px rgba(0, 255, 255, 0.3)",
        },
        listening: {
            scale: [1, 1.1, 1],
            opacity: 0.9,
            boxShadow: "0 0 40px 10px rgba(0, 255, 255, 0.4)",
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
            },
        },
        speaking: {
            scale: [1, 1.2, 0.9, 1.1, 1],
            opacity: 1,
            boxShadow: [
                "0 0 40px 10px rgba(0, 255, 255, 0.5)",
                "0 0 80px 20px rgba(121, 40, 202, 0.6)",
                "0 0 40px 10px rgba(0, 255, 255, 0.5)",
            ],
            transition: {
                duration: 0.5,
                repeat: Infinity,
                ease: "easeInOut",
            },
        },
        processing: {
            rotate: 360,
            scale: 1,
            boxShadow: "0 0 30px 5px rgba(255, 0, 128, 0.5)",
            transition: {
                rotate: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                },
            },
        },
    };

    return (
        <div className="relative flex items-center justify-center">
            {/* Core Orb */}
            <motion.div
                className={clsx(
                    "w-48 h-48 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 blur-sm z-10",
                    "border border-white/20 backdrop-blur-md"
                )}
                variants={variants}
                animate={state}
                initial="initial"
            >
                <div className="absolute inset-0 rounded-full bg-white/10 mix-blend-overlay" />
            </motion.div>

            {/* Outer Glow Rings - Decorative */}
            <motion.div
                className="absolute w-64 h-64 rounded-full border border-cyan-500/20 z-0"
                animate={{
                    scale: state === "speaking" ? [1, 1.05, 1] : 1,
                    opacity: state === "speaking" ? [0.2, 0.4, 0.2] : 0.2,
                }}
                transition={{ duration: 1, repeat: Infinity }}
            />
            <motion.div
                className="absolute w-80 h-80 rounded-full border border-purple-500/10 z-0"
                animate={{
                    rotate: -360,
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
        </div>
    );
}
