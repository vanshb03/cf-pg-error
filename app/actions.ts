"use server";

import { getDbAsync } from "@/lib/db";
import { gamertagAlias } from "@/lib/schema/pg";

export async function getGamertagAliases() {
    try {
        const db = await getDbAsync();
        const result = await db.select().from(gamertagAlias);
        return { success: true, data: result };
    } catch (error: any) {
        console.error("Error fetching gamertag aliases:", error);
        return { success: false, error: error.message };
    }
}
