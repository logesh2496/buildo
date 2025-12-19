"use client";

import { motion } from "framer-motion";
import { Mic, Headphones } from "lucide-react";

interface PermissionModalProps {
    onEnable: () => void;
}

export function PermissionModal({ onEnable }: PermissionModalProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-50 flex flex-col items-center justify-center max-w-md p-8 mx-auto text-center"
        >
            <motion.button
                onClick={onEnable}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-white/5 border border-white/10 text-cyan-400 cursor-pointer hover:bg-white/10 transition-colors shadow-lg shadow-cyan-500/20"
            >
                <Mic className="w-8 h-8" />
            </motion.button>


            <p className="text-xs text-white/30">Tap microphone to start</p>
        </motion.div>
    );
}
