import { pgTable, text, timestamp, uuid, varchar, integer, pgEnum } from "drizzle-orm/pg-core";
import { users } from "./users";
import { channels } from "./channels";
import { STREAM_STATUS } from "@/lib/utils/constants";

export const streamStatusEnum = pgEnum("stream_status", [
    STREAM_STATUS.SCHEDULED,
    STREAM_STATUS.PREPARING,
    STREAM_STATUS.LIVE,
    STREAM_STATUS.ENDING,
    STREAM_STATUS.ENDED,
    STREAM_STATUS.FAILED,
    STREAM_STATUS.CANCELLED,
]);

export const streams = pgTable("streams", {
    id: uuid("id").primaryKey().defaultRandom(),
    streamerId: uuid("streamer_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
    channelId: uuid("channel_id")
        .notNull()
        .references(() => channels.id, { onDelete: "cascade" }),

    // Stream metadata
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description"),
    game: varchar("game", { length: 100 }), // Game being played

    // Mux integration
    muxLiveStreamId: varchar("mux_live_stream_id", { length: 255 }),
    muxPlaybackId: varchar("mux_playback_id", { length: 255 }),
    muxStreamKey: varchar("mux_stream_key", { length: 255 }),

    // Stream status
    status: streamStatusEnum("status").notNull().default(STREAM_STATUS.SCHEDULED),

    // Timing
    scheduledStartTime: timestamp("scheduled_start_time").notNull(),
    actualStartTime: timestamp("actual_start_time"),
    scheduledEndTime: timestamp("scheduled_end_time").notNull(),
    actualEndTime: timestamp("actual_end_time"),
    durationMinutes: integer("duration_minutes").notNull(), // Max 90 minutes

    // Metrics
    peakViewers: integer("peak_viewers").default(0),
    totalViews: integer("total_views").default(0),

    // Recording
    recordingUrl: text("recording_url"),

    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Stream = typeof streams.$inferSelect;
export type NewStream = typeof streams.$inferInsert;
