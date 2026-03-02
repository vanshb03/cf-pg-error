import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const gamertagAlias = pgTable("gamertag_alias", {
    id: text("id").primaryKey(),
    alias: text("alias").notNull().unique(),
    canonical: text("canonical").notNull(),
    createdAt: timestamp("createdAt", { withTimezone: true, mode: 'string' }).notNull(),
});
