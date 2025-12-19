import { db } from "@/lib/firebase";
import { ProductOverview } from "@/types/project";
import { collection, getDocs, query, where } from "firebase/firestore";

export async function getUserProjects(userId: string): Promise<ProductOverview[]> {
    try {
        const q = query(collection(db, "projects"), where("userId", "==", userId));
        const querySnapshot = await getDocs(q);
        const fetchedProjects: ProductOverview[] = [];
        querySnapshot.forEach((doc) => {
            fetchedProjects.push(doc.data() as ProductOverview);
        });
        return fetchedProjects;
    } catch (error) {
        console.error("Error getting user projects:", error);
        throw error;
    }
}

export async function getProjectBySlug(slug: string): Promise<ProductOverview | null> {
    try {
        const q = query(collection(db, "projects"), where("projectSlug", "==", slug));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return null;
        }

        return querySnapshot.docs[0].data() as ProductOverview;
    } catch (error) {
        console.error("Error getting project by slug:", error);
        throw error;
    }
}
