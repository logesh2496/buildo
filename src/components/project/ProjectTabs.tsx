"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export type TabId = "details" | "kanban" | "notes" | "crm";

interface ProjectTabsProps {
    activeTab: TabId;
    onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string }[] = [
    { id: "details", label: "Details" },
    { id: "kanban", label: "Kanban" },
    { id: "notes", label: "Notes" },
    { id: "crm", label: "CRM" },
];

export function ProjectTabs({ activeTab, onTabChange }: ProjectTabsProps) {
    return (
        <div className="flex items-center gap-1 p-1 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 w-fit">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={clsx(
                        "relative px-6 py-2 text-sm font-medium rounded-lg transition-colors z-10",
                        activeTab === tab.id ? "text-black" : "text-white/60 hover:text-white"
                    )}
                >
                    {activeTab === tab.id && (
                        <motion.div
                            layoutId="activeTab"
                            className="absolute inset-0 bg-cyan-400 rounded-lg -z-10"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
