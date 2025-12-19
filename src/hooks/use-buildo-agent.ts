import { useConversation } from "@elevenlabs/react";
import { useState, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ProductOverview, FeatureBacklog } from "@/types/project";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, addDoc, doc, updateDoc } from "firebase/firestore";

export type BuildoState = "initial" | "listening" | "speaking" | "processing";

export function useBuildoAgent() {
    const router = useRouter();
    const [state, setState] = useState<BuildoState>("initial");
    const [projectOverview, setProjectOverview] = useState<string>("");
    const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
    const currentProjectIdRef = useRef<string | null>(null);
    const { user } = useAuth();
    const userRef = useRef(user);

    // Keep refs in sync
    useEffect(() => {
        currentProjectIdRef.current = currentProjectId;
    }, [currentProjectId]);

    useEffect(() => {
        userRef.current = user;
    }, [user]);

    // REPLACE WITH YOUR AGENT ID
    // For demo purposes, we can default to a public one or require environment variable
    const agentId = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID || "REPLACE_WITH_YOUR_AGENT_ID";

    const conversation = useConversation({
        onConnect: () => {
            setState("listening");
        },
        onDisconnect: () => {
            setState("initial");
        },
        onMessage: (message) => {
            // Optional: Handle text messages if needed
            console.log("Message:", message);
        },
        onError: (error) => {
            console.error("ElevenLabs Error:", error);
            setState("initial");
        },
    });

    const { status, isSpeaking } = conversation;

    // Sync internal state with conversation status
    useEffect(() => {
        if (status === "connected") {
            if (isSpeaking) {
                setState("speaking");
            } else {
                setState("listening");
            }
        } else if (status === "connecting") {
            setState("processing");
        } else {
            setState("initial");
        }
    }, [status, isSpeaking]);

    const startSession = useCallback(async () => {
        try {
            await navigator.mediaDevices.getUserMedia({ audio: true });
            await conversation.startSession({
                agentId: agentId,
                clientTools: {
                    createProductOverview: async (parameters: ProductOverview) => {
                        console.log("Creating product overview:", parameters);

                        try {
                            const currentUser = userRef.current;
                            if (!currentUser) {
                                console.warn("User not authenticated, cannot create project in Firestore.");
                                return "Error: User must be signed in to create a project.";
                            }

                            // 1. Create project in Firestore
                            const docRef = await addDoc(collection(db, "projects"), {
                                ...parameters,
                                ownerId: currentUser.uid,
                                createdAt: new Date().toISOString(),
                            });

                            const newProjectId = docRef.id;
                            console.log("Project created with ID:", newProjectId);


                            // 2. Set the current project ID in state and ref
                            setCurrentProjectId(newProjectId);
                            currentProjectIdRef.current = newProjectId;

                            // 3. Redirect to project page
                            setTimeout(() => {
                                router.push(`/project/${parameters.projectSlug}`);
                            }, 1000);

                            return "Project created successfully. Redirecting user to the project dashboard.";
                        } catch (error) {
                            console.error("Error creating project:", error);
                            return "Failed to save project. Please try again.";
                        }
                    },
                    createFeatureBacklog: async (parameters: FeatureBacklog) => {
                        console.log("Creating feature backlog:", parameters);

                        // Use ref to get latest value inside closure
                        const projectId = currentProjectIdRef.current;

                        if (!projectId) {
                            console.error("No current project ID found in state.");
                            return "Error: No active project session found. Please create a project overview first.";
                        }

                        try {
                            const projectRef = doc(db, "projects", projectId);
                            await updateDoc(projectRef, {
                                ...parameters, // This spreads features[] and totalEstimatedPoints
                                updatedAt: new Date().toISOString()
                            });

                            return `Feature backlog created with ${parameters.features.length} features and ${parameters.totalEstimatedPoints} points for project.`;

                        } catch (error) {
                            console.error("Error updating feature backlog:", error);
                            return "Failed to save feature backlog.";
                        }

                    }
                }
            } as any);
        } catch (error) {
            console.error("Failed to start session:", error);
            alert("Failed to access microphone or connect to agent.");
        }
    }, [conversation, agentId]);

    const endSession = useCallback(async () => {
        await conversation.endSession();
    }, [conversation]);

    return {
        state,
        startSession,
        endSession,
        isConnected: status === "connected",
        projectOverview,
    };
}
