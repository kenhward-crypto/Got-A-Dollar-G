import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Waster records for tracking payments
export const wasters = pgTable("wasters", {
  id: serial("id").primaryKey(),
  name: text("name"),
  reason: text("reason"),
  country: text("country"),
  countryCode: text("country_code"),
  userEmail: text("user_email"),
  friendEmail: text("friend_email"),
  stripeSessionId: text("stripe_session_id"),
  amount: integer("amount").default(100), // in cents
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertWasterSchema = createInsertSchema(wasters).omit({
  id: true,
  createdAt: true,
});

export type InsertWaster = z.infer<typeof insertWasterSchema>;
export type Waster = typeof wasters.$inferSelect;

// Stats table for tracking totals
export const stats = pgTable("stats", {
  id: serial("id").primaryKey(),
  totalWasted: integer("total_wasted").default(0).notNull(),
});

export type Stats = typeof stats.$inferSelect;

// Country leaderboard aggregation type
export type CountryLeaderboard = {
  country: string;
  countryCode: string;
  totalWasted: number;
  wasterCount: number;
};
