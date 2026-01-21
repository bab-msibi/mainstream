import { pgTable, timestamp, uuid, integer, pgEnum, text, boolean } from "drizzle-orm/pg-core";
import { users } from "./users";
import { channels } from "./channels";
import { streams } from "./streams";
import { SLOT_STATUS } from "@/lib/utils/constants";

export const slotStatusEnum = pgEnum("slot_status", [
    SLOT_STATUS.PENDING,
    SLOT_STATUS.APPROVED,
    SLOT_STATUS.ACTIVE,
    SLOT_STATUS.COMPLETED,
    SLOT_STATUS.CANCELLED,
    SLOT_STATUS.EXPIRED,
]);

export const schedules = pgTable("schedules", {
    id: uuid("id").primaryKey().defaultRandom(),
    streamerId: uuid("streamer_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
    channelId: uuid("channel_id")
        .notNull()
        .references(() => channels.id, { onDelete: "cascade" }),
    streamId: uuid("stream_id").references(() => streams.id, { onDelete: "set null" }),

    // Slot timing
    startTime: timestamp("start_time").notNull(),
    endTime: timestamp("end_time").notNull(),
    durationMinutes: integer("duration_minutes").notNull(), // Max 90 minutes

    // Slot status
    status: slotStatusEnum("status").notNull().default(SLOT_STATUS.PENDING),

    // Approval workflow (optional)
    requiresApproval: boolean("requires_approval").default(false),
    approvedBy: uuid("approved_by").references(() => users.id),
    approvedAt: timestamp("approved_at"),
    rejectionReason: text("rejection_reason"),

    // Metadata
    notes: text("notes"),

    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Schedule = typeof schedules.$inferSelect;
export type NewSchedule = typeof schedules.$inferInsert;
