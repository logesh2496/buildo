"use client";

import { ProductOverview, TargetUser } from "@/types/project";
import { motion } from "framer-motion";

interface ProjectDetailsProps {
    data: ProductOverview;
}

export function ProjectDetails({ data }: ProjectDetailsProps) {
    if (!data) return null;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-7xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Core Idea Section */}
            <motion.div className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6" variants={itemVariants}>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <h3 className="text-cyan-400 text-sm font-mono uppercase tracking-wider mb-2">The Problem</h3>
                    <p className="text-xl text-white font-light leading-relaxed">
                        {data.problemStatement}
                    </p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <h3 className="text-purple-400 text-sm font-mono uppercase tracking-wider mb-2">The Solution</h3>
                    <p className="text-xl text-white font-light leading-relaxed">
                        {data.solutionSummary}
                    </p>
                </div>
            </motion.div>

            {/* Strategic Overview Grid */}
            <motion.div className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 mt-2" variants={itemVariants}>
                {data.valueProposition && (
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <h3 className="text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4 border-b border-white/10 pb-2">Value Proposition</h3>
                        <ul className="space-y-3">
                            {data.valueProposition.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                                    <span className="text-emerald-400/50 mt-1">•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {data.successMetrics && (
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <h3 className="text-blue-400 text-xs font-mono uppercase tracking-wider mb-4 border-b border-white/10 pb-2">Success Metrics</h3>
                        <ul className="space-y-3">
                            {data.successMetrics.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                                    <span className="text-blue-400/50 mt-1">•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {data.keyAssumptions && (
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <h3 className="text-amber-400 text-xs font-mono uppercase tracking-wider mb-4 border-b border-white/10 pb-2">Key Assumptions</h3>
                        <ul className="space-y-3">
                            {data.keyAssumptions.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                                    <span className="text-amber-400/50 mt-1">•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </motion.div>

            {/* Target Users Breakdown */}
            <motion.div className="col-span-1 lg:col-span-2 mt-8" variants={itemVariants}>
                <h2 className="text-2xl font-bold text-white mb-6">Target Segments</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {data.targetUsers.map((user, idx) => (
                        <UserPersonaCard key={idx} user={user} index={idx} />
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}

function UserPersonaCard({ user, index }: { user: TargetUser; index: number }) {
    return (
        <div className="group relative p-6 rounded-2xl bg-black/40 border border-white/10 hover:border-cyan-500/30 transition-all duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl text-white select-none">
                {String(index + 1).padStart(2, '0')}
            </div>

            <h3 className="text-lg font-bold text-white mb-2 relative z-10">{user.segmentName}</h3>
            <p className="text-white/60 text-sm mb-6 relative z-10 min-h-[40px]">{user.description}</p>

            <div className="space-y-4 relative z-10">
                <div>
                    <label className="text-xs text-red-300 uppercase tracking-wider font-semibold">Pain Points</label>
                    <p className="text-sm text-gray-300 mt-1">{user.painPoints}</p>
                </div>
                <div>
                    <label className="text-xs text-green-300 uppercase tracking-wider font-semibold">Goals</label>
                    <p className="text-sm text-gray-300 mt-1">{user.goals}</p>
                </div>
                <div>
                    <label className="text-xs text-cyan-300 uppercase tracking-wider font-semibold">Typical Behavior</label>
                    <p className="text-sm text-gray-300 mt-1">{user.behaviors}</p>
                </div>
            </div>
        </div>
    );
}
