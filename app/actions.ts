"use server";

import { fetchFromDbApi } from "@/lib/api";

export async function getGamertagAliases() {
    try {
        const result = await fetchFromDbApi('/gamertags', { cache: 'no-store' });
        return result;
    } catch (error: any) {
        console.error("Error fetching gamertag aliases:", error);
        return { success: false, error: error.message };
    }
}
