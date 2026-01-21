import { pgTable, text, timestamp, uuid, boolean, pgEnum } from "drizzle-orm/pg-core";
import { users } from "./users";
import { NOTIFICATION_TYPES } from "@/lib/utils/constants";

export const notificationTypeEnum = pgEnum("notification_type", [
    NOTIFICATION_TYPES.STREAM_STARTING,
    NOTIFICATION_TYPES.STREAM_LIVE,
    NOTIFICATION_TYPES.STREAM_ENDING,
    NOTIFICATION_TYPES.STREAM_ENDED,
    NOTIFICATION_TYPES.SLOT_APPROVED,
    NOTIFICATION_TYPES.SLOT_REJECTED,
    NOTIFICATION_TYPES.SLOT_CANCELLED,
]);

export const notifications = pgTable("notifications", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),

    type: notificationTypeEnum("type").notNull(),
    title: text("title").notNull(),
    message: text("message").notNull(),

    // Optional link to related resource
    link: text("link"),

    // Read status
    isRead: boolean("is_read").notNull().default(false),
    readAt: timestamp("read_at"),

    createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Notification = typeof notifications.$inferSelect;
export type NewNotification = typeof notifications.$inferInsert;
