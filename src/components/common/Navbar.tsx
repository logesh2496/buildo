"use client";

import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export function Navbar() {
    const { user } = useAuth();
    const pathname = usePathname();

    // Do not show on landing page
    if (pathname === "/") return null;

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/40 backdrop-blur-md border-b border-white/5"
        >
            <Link href="/" className="group flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60 group-hover:to-white transition-all uppercase">
                    Buildo
                </span>
            </Link>

            {user && (
                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end hidden sm:flex">
                        <span className="text-sm font-medium text-white/90">{user.displayName || "User"}</span>
                        <span className="text-xs text-white/40">{user.email}</span>
                    </div>
                    <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white/10">
                        {user.photoURL ? (
                            <img
                                src={user.photoURL}
                                alt={user.displayName || "User"}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-900 to-blue-900 text-sm font-bold text-white">
                                {(user.displayName || user.email || "?")[0].toUpperCase()}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </motion.nav>
    );
}
