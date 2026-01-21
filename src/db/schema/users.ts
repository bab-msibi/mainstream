import { pgTable, text, timestamp, uuid, varchar, integer, pgEnum } from "drizzle-orm/pg-core";
import { USER_ROLES } from "@/lib/utils/constants";

export const userRoleEnum = pgEnum("user_role", [
    USER_ROLES.USER,
    USER_ROLES.STREAMER,
    USER_ROLES.ADMIN,
]);

export const users = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    name: varchar("name", { length: 255 }).notNull(),
    username: varchar("username", { length: 50 }).unique(),
    avatar: text("avatar"),
    role: userRoleEnum("role").notNull().default(USER_ROLES.USER),
    bio: text("bio"),
    emailVerified: timestamp("email_verified"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
