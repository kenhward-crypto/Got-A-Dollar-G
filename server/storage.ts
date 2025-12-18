import { 
  users, wasters, stats,
  type User, type InsertUser, 
  type Waster, type InsertWaster,
  type CountryLeaderboard
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Waster methods
  createWaster(waster: InsertWaster): Promise<Waster>;
  getRecentWasters(limit?: number): Promise<Waster[]>;
  getWasterBySessionId(sessionId: string): Promise<Waster | undefined>;
  
  // Stats methods
  getTotalWasted(): Promise<{ totalWasted: number; wasterCount: number }>;
  incrementTotalWasted(amount: number): Promise<void>;
  
  // Leaderboard methods
  getCountryLeaderboard(): Promise<CountryLeaderboard[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Waster methods
  async createWaster(insertWaster: InsertWaster): Promise<Waster> {
    const [waster] = await db.insert(wasters).values(insertWaster).returning();
    return waster;
  }

  async getRecentWasters(limit: number = 50): Promise<Waster[]> {
    return db.select().from(wasters).orderBy(desc(wasters.createdAt)).limit(limit);
  }

  async getWasterBySessionId(sessionId: string): Promise<Waster | undefined> {
    const [waster] = await db.select().from(wasters).where(eq(wasters.stripeSessionId, sessionId));
    return waster || undefined;
  }

  // Stats methods
  async getTotalWasted(): Promise<{ totalWasted: number; wasterCount: number }> {
    // Get count of wasters
    const countResult = await db.select({ count: sql<number>`count(*)` }).from(wasters);
    const wasterCount = Number(countResult[0]?.count || 0);
    
    // Get total amount
    const sumResult = await db.select({ total: sql<number>`coalesce(sum(${wasters.amount}), 0)` }).from(wasters);
    const totalWasted = Number(sumResult[0]?.total || 0);
    
    return { totalWasted, wasterCount };
  }

  async incrementTotalWasted(amount: number): Promise<void> {
    // This is handled automatically by inserting wasters
    // The getTotalWasted method calculates the sum
  }

  // Leaderboard methods
  async getCountryLeaderboard(): Promise<CountryLeaderboard[]> {
    const result = await db
      .select({
        country: wasters.country,
        countryCode: wasters.countryCode,
        totalWasted: sql<number>`sum(${wasters.amount})`,
        wasterCount: sql<number>`count(*)`,
      })
      .from(wasters)
      .where(sql`${wasters.country} is not null`)
      .groupBy(wasters.country, wasters.countryCode)
      .orderBy(desc(sql`sum(${wasters.amount})`))
      .limit(20);

    return result.map((row) => ({
      country: row.country || "Unknown",
      countryCode: row.countryCode || "XX",
      totalWasted: Number(row.totalWasted || 0),
      wasterCount: Number(row.wasterCount || 0),
    }));
  }
}

export const storage = new DatabaseStorage();
