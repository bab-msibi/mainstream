import { pgTable, timestamp, uuid, primaryKey } from "drizzle-orm/pg-core";
import { users } from "./users";
import { channels } from "./channels";

export const channelFollows = pgTable(
    "channel_follows",
    {
        userId: uuid("user_id")
            .notNull()
            .references(() => users.id, { onDelete: "cascade" }),
        channelId: uuid("channel_id")
            .notNull()
            .references(() => channels.id, { onDelete: "cascade" }),
        createdAt: timestamp("created_at").notNull().defaultNow(),
    },
    (table) => ({
        pk: primaryKey({ columns: [table.userId, table.channelId] }),
    })
);

export const streamerFollows = pgTable(
    "streamer_follows",
    {
        userId: uuid("user_id")
            .notNull()
            .references(() => users.id, { onDelete: "cascade" }),
        streamerId: uuid("streamer_id")
            .notNull()
            .references(() => users.id, { onDelete: "cascade" }),
        createdAt: timestamp("created_at").notNull().defaultNow(),
    },
    (table) => ({
        pk: primaryKey({ columns: [table.userId, table.streamerId] }),
    })
);

export type ChannelFollow = typeof channelFollows.$inferSelect;
export type NewChannelFollow = typeof channelFollows.$inferInsert;
export type StreamerFollow = typeof streamerFollows.$inferSelect;
export type NewStreamerFollow = typeof streamerFollows.$inferInsert;
