import { ProductOverview } from "@/types/project";

export const projects: ProductOverview[] = [
    {
        projectTitle: "Undone Watches",
        projectSlug: "undone-watches",
        problemStatement: "Users struggle to find unique, customizable watches online.",
        solutionSummary: "A platform for customizing and purchasing unique watches.",
        targetUsers: [
            {
                painPoints: "Limited customization options",
                description: "Watch enthusiasts who value uniqueness",
                behaviors: "Browses watch forums, follows watch brands on social media",
                goals: "To own a unique timepiece",
                segmentName: "Watch Collectors"
            }
        ],
        valueProposition: ["Customizable designs", "High-quality materials"],
        successMetrics: ["Sales conversion rate", "User engagement"],
        keyAssumptions: ["Users are willing to pay a premium for customization"],
        rawIdea: "Customizable watch platform"
    },
    {
        projectTitle: "Buildo Core",
        projectSlug: "buildo-core",
        problemStatement: "Managing software projects is complex and disjointed.",
        solutionSummary: "An AI-powered project management tool.",
        targetUsers: [
            {
                painPoints: "Fragmented tools, lack of visibility",
                description: "Product managers and developers",
                behaviors: "Uses Jira, Trello, Slack daily",
                goals: "To streamline project workflows",
                segmentName: "Tech Teams"
            }
        ],
        valueProposition: ["AI-driven insights", "Unified dashboard"],
        successMetrics: ["Active daily users", "Task completion rate"],
        keyAssumptions: ["AI can accurately predict project risks"],
        rawIdea: "AI project manager"
    }
];
