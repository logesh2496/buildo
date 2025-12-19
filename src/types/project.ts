export interface TargetUser {
    painPoints: string;
    description: string;
    behaviors: string;
    goals: string;
    segmentName: string;
}

export interface ProductOverview {
    projectTitle: string;
    projectSlug: string;
    problemStatement: string;
    solutionSummary: string;
    targetUsers: TargetUser[];
    valueProposition: string[];
    successMetrics: string[];
    keyAssumptions: string[];
    rawIdea: string;
}

export interface Task {
    taskTitle: string;
    category: "Frontend" | "Backend" | "API" | "Design" | "Infra";
    storyPoints: number;
    priority: "High" | "Medium" | "Low";
}

export interface Feature {
    featureName: string;
    featureDescription: string;
    tasks: Task[];
}

export interface FeatureBacklog {
    features: Feature[];
    totalEstimatedPoints?: number;
}
