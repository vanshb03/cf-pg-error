import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/node-postgres";
import { cache } from "react";
import * as schema from "./schema/pg";
import { Pool } from "pg";

export const getDb = cache(() => {
    const { env } = getCloudflareContext();
    const connectionString = env.HYPERDRIVE.connectionString;
    const pool = new Pool({
        connectionString,
        // You don't want to reuse the same connection for multiple requests
        maxUses: 1,
    });
    return drizzle({ client: pool, schema });
});

// This is the one to use for static routes (i.e. ISR/SSG)
export const getDbAsync = cache(async () => {
    const { env } = await getCloudflareContext({ async: true });
    const connectionString = env.HYPERDRIVE.connectionString;
    const pool = new Pool({
        connectionString,
        // You don't want to reuse the same connection for multiple requests
        maxUses: 1,
    });
    return drizzle({ client: pool, schema });
});
