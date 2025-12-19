"use client";

import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export function AuthOverlay() {
    const { user, loading, signIn } = useAuth();
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) return null;

    // Don't show anything while initial auth check is loading
    if (loading) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 text-white">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    // If user is authenticated, render nothing (allow access to app)
    if (user) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
            <div className="w-full max-w-md space-y-8 rounded-xl bg-zinc-900 p-8 text-center shadow-2xl ring-1 ring-white/10">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight text-white">Welcome to Buildo</h2>
                    <p className="text-gray-400">Turn your ideas into reality. The smartest way to build with AI.</p>
                </div>

                <button
                    onClick={signIn}
                    className="group relative flex w-full items-center justify-center gap-3 rounded-lg bg-white px-6 py-3 text-base font-semibold text-black transition-all hover:bg-gray-200 active:scale-95"
                >
                    <img
                        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                        alt="Google"
                        className="h-5 w-5"
                    />
                    Sign in with Google
                </button>
            </div>
        </div>
    );
}
