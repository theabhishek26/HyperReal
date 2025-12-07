import { type User, type InsertUser, type ImageConversion, type InsertImageConversion, users, imageConversions } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createConversion(conversion: InsertImageConversion): Promise<ImageConversion>;
  getConversion(id: number): Promise<ImageConversion | undefined>;
  updateConversion(id: number, updates: Partial<ImageConversion>): Promise<ImageConversion | undefined>;
  listConversions(): Promise<ImageConversion[]>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async createConversion(conversion: InsertImageConversion): Promise<ImageConversion> {
    const result = await db.insert(imageConversions).values(conversion).returning();
    return result[0];
  }

  async getConversion(id: number): Promise<ImageConversion | undefined> {
    const result = await db.select().from(imageConversions).where(eq(imageConversions.id, id)).limit(1);
    return result[0];
  }

  async updateConversion(id: number, updates: Partial<ImageConversion>): Promise<ImageConversion | undefined> {
    const result = await db.update(imageConversions)
      .set(updates)
      .where(eq(imageConversions.id, id))
      .returning();
    return result[0];
  }

  async listConversions(): Promise<ImageConversion[]> {
    const result = await db.select().from(imageConversions).orderBy(imageConversions.createdAt);
    return result;
  }
}

export const storage = new DbStorage();
