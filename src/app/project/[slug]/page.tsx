"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ActiveBackground } from "@/components/ActiveBackground";
import { ProjectTabs, TabId } from "@/components/project/ProjectTabs";
import { ProjectDetails } from "@/components/project/ProjectDetails";
import { ProductOverview } from "@/types/project";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getProjectBySlug } from "@/lib/projects.db";

export default function ProjectPage() {
    const params = useParams();
    const slug = params.slug as string;

    const [activeTab, setActiveTab] = useState<TabId>("details");
    const [projectData, setProjectData] = useState<ProductOverview | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                setLoading(true);
                // First try to find in Firebase
                const project = await getProjectBySlug(slug);

                if (project) {
                    setProjectData(project);
                } else {
                    // Fallback to localStorage
                    const storedData = localStorage.getItem(`project_${slug}`);
                    if (storedData) {
                        setProjectData(JSON.parse(storedData));
                    } else {
                        console.warn("No project data found for slug:", slug);
                    }
                }
            } catch (error) {
                console.error("Error fetching project:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProject();
    }, [slug]);

    if (loading) return null;

    if (!projectData) {
        return (
            <main className="relative min-h-screen text-white flex flex-col items-center justify-center">
                <ActiveBackground state="initial" />
                <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
                <Link href="/" className="text-cyan-400 hover:underline">Return Home</Link>
            </main>
        );
    }

    return (
        <main className="relative h-screen overflow-y-auto text-white selection:bg-cyan-500/30 pb-20">
            <ActiveBackground state="initial" />

            {/* Header */}
            <header className="sticky top-0 z-50 backdrop-blur-md border-b border-white/5 bg-black/20">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 hover:bg-white/10 rounded-full transition-colors">
                            <ArrowLeft size={20} className="text-white/70" />
                        </Link>
                        <h1 className="text-lg font-bold tracking-wide uppercase">{projectData.projectSlug}</h1>
                    </div>

                    <ProjectTabs activeTab={activeTab} onTabChange={setActiveTab} />

                    <div className="w-10" /> {/* Spacer for balance */}
                </div>
            </header>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 mt-12">
                <div className="mb-12">
                    <h1 className="text-5xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                        {projectData.rawIdea}
                    </h1>
                    <p className="text-xl text-white/60 font-light max-w-2xl">
                        Project Overview & Strategy
                    </p>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                    >
                        {activeTab === "details" && <ProjectDetails data={projectData} />}
                        {activeTab === "kanban" && <PlaceholderTab name="Kanban Board" />}
                        {activeTab === "notes" && <PlaceholderTab name="Project Notes" />}
                        {activeTab === "crm" && <PlaceholderTab name="CRM & Contacts" />}
                    </motion.div>
                </AnimatePresence>
            </div>
        </main>
    );
}

function PlaceholderTab({ name }: { name: string }) {
    return (
        <div className="w-full h-96 rounded-2xl border border-dashed border-white/20 flex flex-col items-center justify-center text-white/30">
            <p className="text-2xl font-light">{name}</p>
            <p className="text-sm mt-2">Coming Soon</p>
        </div>
    );
}
