import { pgTable, text, timestamp, uuid, integer, boolean } from "drizzle-orm/pg-core";

export const channels = pgTable("channels", {
    id: uuid("id").primaryKey().defaultRandom(),
    channelNumber: integer("channel_number").notNull().unique(), // 101, 102
    name: text("name").notNull(), // "Channel 101", "Gaming Arena"
    description: text("description"),
    thumbnail: text("thumbnail"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Channel = typeof channels.$inferSelect;
export type NewChannel = typeof channels.$inferInsert;
