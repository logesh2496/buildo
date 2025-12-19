"use client";

import { AnimatePresence, motion } from "framer-motion";

import { ActiveBackground } from "@/components/ActiveBackground";
import { PermissionModal } from "@/components/PermissionModal";
import { useBuildoAgent } from "@/hooks/use-buildo-agent";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ProductOverview } from "@/types/project";
import { getUserProjects } from "@/lib/projects.db";

export default function Home() {
  const { state: appState, startSession, isConnected, projectOverview } = useBuildoAgent();
  const { user } = useAuth();
  const [userProjects, setUserProjects] = useState<ProductOverview[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      if (!user) {
        setUserProjects([]);
        setLoadingProjects(false);
        return;
      }

      try {
        const fetchedProjects = await getUserProjects(user.uid);
        setUserProjects(fetchedProjects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoadingProjects(false);
      }
    };

    fetchProjects();
  }, [user]);

  const handleStartExperience = async () => {
    await startSession();
  };

  return (
    <main className="relative flex flex-col items-center min-h-screen overflow-x-hidden overflow-y-auto text-center selection:bg-cyan-500/30 pt-24 pb-12">

      {/* Dynamic Background */}
      <ActiveBackground state={appState} />

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6">

        {/* Header / Logo - Always visible but subtle */}
        {(isConnected || appState !== "initial") && (
          <motion.div
            className="absolute top-0 left-0 right-0 p-8 flex justify-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="flex flex-col items-center gap-2">
              <h1 className="text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60 uppercase">
                Buildo
              </h1>
            </div>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {!isConnected && appState === "initial" ? (
            <motion.div
              key="modal"
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="mb-12 flex flex-col items-center text-center">
                <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 uppercase mb-6 drop-shadow-2xl">
                  Buildo
                </h1>
                <h2 className="text-2xl md:text-3xl font-light tracking-wide text-white/80">
                  Project management, <span className="text-cyan-400 font-normal">powered by Voice AI.</span>
                </h2>
              </div>

              <PermissionModal onEnable={handleStartExperience} />
            </motion.div>
          ) : (
            <motion.div
              key="active-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center h-[60vh] relative"
            >
              {/* Central Area for Future Actionable Content */}
              <div className="w-full max-w-2xl aspect-video rounded-xl border border-white/10 bg-black/20 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                {projectOverview ? (
                  <motion.textarea
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="w-full h-full bg-transparent p-6 text-white outline-none resize-none font-light leading-relaxed scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent"
                    value={projectOverview}
                    readOnly
                  />
                ) : (
                  <p className="text-white/30 font-light">Agent Active Context</p>
                )}
              </div>

              {/* Status Text - moved below */}
              <motion.div
                className="mt-8 space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-2 justify-center">
                  {appState === "listening" && (
                    <span className="text-sm font-medium tracking-widest text-cyan-400 uppercase animate-pulse">Listening...</span>
                  )}
                  {appState === "speaking" && (
                    <span className="text-sm font-medium tracking-widest text-purple-400 uppercase animate-pulse">Buildo Speaking...</span>
                  )}
                  {appState === "processing" && (
                    <span className="text-sm font-medium tracking-widest text-pink-400 uppercase animate-pulse">Connecting / Processing...</span>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Projects Section - Only visible in initial state */}
      {!isConnected && appState === "initial" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-20 mt-12"
        >
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12" />

          <h3 className="text-sm font-medium text-white/40 mb-8 uppercase tracking-widest text-left">Select a Project</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loadingProjects ? (
              <div className="col-span-full py-12 text-center">
                <p className="text-white/40 font-light animate-pulse">Loading projects...</p>
              </div>
            ) : userProjects.length === 0 ? (
              <div className="col-span-full py-12 text-center rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm">
                <p className="text-white/40 font-light">Your projects will show here.</p>
              </div>
            ) : (
              userProjects.map((project, idx) => (
                <Link key={project.projectSlug || idx} href={`/project/${project.projectSlug}`} className="block">
                  <motion.div
                    whileHover={{ scale: 1.01, y: -2 }}
                    className="group relative p-8 h-full rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all text-left hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10"
                  >
                    <div className="flex flex-col h-full">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">{project.projectTitle}</h4>
                        <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-white/60 border border-white/10 uppercase tracking-wider">
                          {project.targetUsers?.[0]?.segmentName || 'Project'}
                        </span>
                      </div>

                      <p className="text-white/60 mb-6 font-light leading-relaxed flex-grow line-clamp-3">
                        {project.solutionSummary}
                      </p>

                      <div className="space-y-4">
                        <div className="flex gap-2 flex-wrap">
                          {project.valueProposition?.slice(0, 3).map((prop, i) => (
                            <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-cyan-500/5 text-cyan-300 border border-cyan-500/10">
                              {prop}
                            </span>
                          ))}
                        </div>

                        <div className="pt-4 mt-auto border-t border-white/5 flex justify-between items-center text-sm text-white/40 group-hover:text-white/60 transition-colors">
                          <span>View Dashboard</span>
                          <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))
            )}
          </div>
        </motion.div>
      )}

      {/* Grid overlay to emphasize "tech" feel on top of everything */}
      <div className="fixed inset-0 bg-repeat bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>
    </main>
  );
}
