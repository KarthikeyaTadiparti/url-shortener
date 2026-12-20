import { integer, pgTable, timestamp } from "drizzle-orm/pg-core";
import { urlsTable } from "./urls.js";

export const analyticsTable = pgTable("analytics", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    url_id: integer().notNull().unique().references(() => urlsTable.id),
    count: integer().notNull().default(0),
    created_at: timestamp().defaultNow().notNull(),
    updated_at: timestamp().defaultNow().notNull()
});

export type Analytics = typeof analyticsTable.$inferSelect;
