import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  pgEnum,
  text,
  jsonb,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export const conversations = pgTable("conversations", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 30 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id),
});
export const messageRoleEnum = pgEnum("message_role", ["user", "assistant"]);

export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  content: text("content").notNull(),
  role: messageRoleEnum("role").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  conversationId: uuid("conversation_id")
    .notNull()
    .references(() => conversations.id),
  toolCalls: jsonb("tool_calls").notNull().default([]),
  sources: jsonb("sources").notNull().default([]),
});
