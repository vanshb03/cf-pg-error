import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/postgres-js";
import { cache } from "react";
import * as schema from "./schema/pg";
import postgres from "postgres";

export const getDb = cache(() => {
    const { env } = getCloudflareContext();
    const connectionString = env.buns.connectionString;
    const client = postgres(connectionString, { max: 1 });
    return drizzle({ client, schema });
});

// This is the one to use for static routes (i.e. ISR/SSG)
export const getDbAsync = cache(async () => {
    const { env } = await getCloudflareContext({ async: true });
    const connectionString = env.buns.connectionString;
    const client = postgres(connectionString, { max: 1 });
    return drizzle({ client, schema });
});
